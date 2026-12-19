<?php
/**
 * Chang Music Academy — Full REST API Engine
 *
 * Exposes endpoints under /wp-json/chang/v1/:
 * - GET  /config            (Full site configuration & branch data)
 * - POST /config            (Admin-only: update Customizer theme mods)
 * - GET  /branches          (Branch details, counts & schedules)
 * - GET  /courses           (Filterable by ?branch=abadan|khorramshahr|both)
 * - GET  /teachers          (Filterable by ?branch=abadan|khorramshahr|both)
 * - GET  /gallery           (Filterable by ?branch=abadan|khorramshahr)
 * - POST /leads             (Public: save consultation / placement lead)
 * - GET  /leads             (Admin-only: list saved leads)
 *
 * @package ChangMusicAcademy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Check if current REST user can manage site settings.
 */
function chang_rest_admin_permission() {
	return current_user_can( 'manage_options' );
}

/**
 * Register all Chang REST API routes.
 */
function chang_register_rest_routes() {
	// 1. Site Config (GET public, POST admin-only)
	register_rest_route(
		'chang/v1',
		'/config',
		array(
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => function () {
					return rest_ensure_response( chang_get_full_site_payload() );
				},
				'permission_callback' => '__return_true',
			),
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => 'chang_handle_config_update',
				'permission_callback' => 'chang_rest_admin_permission',
			),
		)
	);

	// 2. Branches summary
	register_rest_route(
		'chang/v1',
		'/branches',
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => 'chang_handle_get_branches',
			'permission_callback' => '__return_true',
		)
	);

	// 3. Courses (optional ?branch=abadan|khorramshahr|both)
	register_rest_route(
		'chang/v1',
		'/courses',
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => 'chang_handle_get_courses',
			'permission_callback' => '__return_true',
			'args'                => array(
				'branch' => array(
					'type'              => 'string',
					'sanitize_callback' => 'sanitize_key',
				),
			),
		)
	);

	// 4. Teachers (optional ?branch=abadan|khorramshahr|both)
	register_rest_route(
		'chang/v1',
		'/teachers',
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => 'chang_handle_get_teachers',
			'permission_callback' => '__return_true',
			'args'                => array(
				'branch' => array(
					'type'              => 'string',
					'sanitize_callback' => 'sanitize_key',
				),
			),
		)
	);

	// 5. Gallery items
	register_rest_route(
		'chang/v1',
		'/gallery',
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => function () {
				return rest_ensure_response( chang_get_gallery_from_wp() );
			},
			'permission_callback' => '__return_true',
		)
	);

	// 6. Leads (POST public, GET admin-only)
	register_rest_route(
		'chang/v1',
		'/leads',
		array(
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => 'chang_handle_lead_submission',
				'permission_callback' => '__return_true',
			),
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => 'chang_handle_get_leads',
				'permission_callback' => 'chang_rest_admin_permission',
			),
		)
	);
}
add_action( 'rest_api_init', 'chang_register_rest_routes' );

/**
 * Filter an array of courses/teachers by branch slug.
 *
 * @param array  $items  Items with 'branch' key.
 * @param string $branch Optional branch slug.
 * @return array
 */
function chang_filter_items_by_branch( $items, $branch = '' ) {
	if ( empty( $branch ) || ! in_array( $branch, array( 'abadan', 'khorramshahr', 'both' ), true ) ) {
		return array_values( $items );
	}
	return array_values(
		array_filter(
			$items,
			function ( $item ) use ( $branch ) {
				$item_branch = $item['branch'] ?? 'khorramshahr';
				return ( 'both' === $item_branch || $item_branch === $branch );
			}
		)
	);
}

/**
 * GET /wp-json/chang/v1/branches
 */
function chang_handle_get_branches() {
	$payload  = chang_get_full_site_payload();
	$courses  = $payload['courses'];
	$teachers = $payload['teachers'];

	$response = array();
	foreach ( array( 'khorramshahr', 'abadan' ) as $slug ) {
		$info              = $payload['branches'][ $slug ] ?? array();
		$info['slug']      = $slug;
		$info['courses']   = count( chang_filter_items_by_branch( $courses, $slug ) );
		$info['teachers']  = count( chang_filter_items_by_branch( $teachers, $slug ) );
		$response[ $slug ] = $info;
	}

	return rest_ensure_response( $response );
}

/**
 * GET /wp-json/chang/v1/courses
 */
function chang_handle_get_courses( WP_REST_Request $request ) {
	$branch  = $request->get_param( 'branch' );
	$courses = chang_get_courses_from_wp();
	return rest_ensure_response( chang_filter_items_by_branch( $courses, (string) $branch ) );
}

/**
 * GET /wp-json/chang/v1/teachers
 */
function chang_handle_get_teachers( WP_REST_Request $request ) {
	$branch   = $request->get_param( 'branch' );
	$teachers = chang_get_teachers_from_wp();
	return rest_ensure_response( chang_filter_items_by_branch( $teachers, (string) $branch ) );
}

/**
 * POST /wp-json/chang/v1/config (Admin only)
 */
function chang_handle_config_update( WP_REST_Request $request ) {
	$params = $request->get_json_params();
	if ( ! is_array( $params ) ) {
		return new WP_Error( 'invalid_payload', 'داده ارسالی نامعتبر است.', array( 'status' => 400 ) );
	}

	$allowed_mods = array(
		'siteName'     => 'chang_site_name',
		'slogan'       => 'chang_slogan',
		'phone'        => 'chang_phone',
		'phoneDisplay' => 'chang_phone_display',
		'workingHours' => 'chang_working_hours',
	);

	foreach ( $allowed_mods as $key => $mod_name ) {
		if ( isset( $params[ $key ] ) ) {
			set_theme_mod( $mod_name, sanitize_text_field( (string) $params[ $key ] ) );
		}
	}

	if ( isset( $params['pricing'] ) && is_array( $params['pricing'] ) ) {
		if ( isset( $params['pricing']['placementDeposit'] ) ) {
			set_theme_mod( 'chang_placement_deposit', max( 0, (int) $params['pricing']['placementDeposit'] ) );
		}
		if ( isset( $params['pricing']['regularTuition'] ) ) {
			set_theme_mod( 'chang_regular_tuition', max( 0, (int) $params['pricing']['regularTuition'] ) );
		}
	}

	if ( isset( $params['branches'] ) && is_array( $params['branches'] ) ) {
		$branch_map = array(
			'khorramshahr' => 'kh',
			'abadan'       => 'ab',
		);
		foreach ( $branch_map as $slug => $prefix ) {
			if ( ! empty( $params['branches'][ $slug ] ) && is_array( $params['branches'][ $slug ] ) ) {
				$b = $params['branches'][ $slug ];
				if ( isset( $b['name'] ) ) {
					set_theme_mod( "chang_{$prefix}_name", sanitize_text_field( (string) $b['name'] ) );
				}
				if ( isset( $b['address'] ) ) {
					set_theme_mod( "chang_{$prefix}_address", sanitize_text_field( (string) $b['address'] ) );
				}
				if ( isset( $b['instagramId'] ) ) {
					set_theme_mod( "chang_{$prefix}_instagram_id", sanitize_text_field( (string) $b['instagramId'] ) );
				}
			}
		}
	}

	return rest_ensure_response(
		array(
			'success' => true,
			'config'  => chang_get_full_site_payload(),
		)
	);
}

/**
 * POST /wp-json/chang/v1/leads (Public)
 */
function chang_handle_lead_submission( WP_REST_Request $request ) {
	$params = $request->get_json_params();
	if ( ! is_array( $params ) ) {
		$params = array();
	}

	$name   = sanitize_text_field( $params['fullName'] ?? '' );
	$phone  = sanitize_text_field( $params['phone'] ?? '' );
	$course = sanitize_text_field( $params['course'] ?? 'مشاوره کلی' );
	$branch = sanitize_key( $params['preferredBranch'] ?? 'khorramshahr' );
	$age    = sanitize_text_field( $params['studentAge'] ?? '' );
	$pay    = sanitize_text_field( $params['paymentChoice'] ?? '' );
	$msg    = sanitize_textarea_field( $params['message'] ?? '' );

	if ( empty( $name ) || empty( $phone ) ) {
		return new WP_Error( 'missing_fields', 'نام و شماره تماس الزامی است.', array( 'status' => 400 ) );
	}

	if ( ! in_array( $branch, array( 'abadan', 'khorramshahr' ), true ) ) {
		$branch = 'khorramshahr';
	}

	$branch_label = ( 'abadan' === $branch ) ? 'شعبه آبادان' : 'شعبه خرمشهر';
	$post_id      = wp_insert_post(
		array(
			'post_type'   => 'chang_lead',
			'post_title'  => sprintf( '%s (%s — %s)', $name, $branch_label, $course ),
			'post_status' => 'publish',
		)
	);

	if ( is_wp_error( $post_id ) || ! $post_id ) {
		return new WP_Error( 'insert_failed', 'خطا در ذخیره درخواست.', array( 'status' => 500 ) );
	}

	update_post_meta( $post_id, '_chang_lead_phone', $phone );
	update_post_meta( $post_id, '_chang_lead_branch', $branch );
	update_post_meta( $post_id, '_chang_lead_course', $course );
	update_post_meta( $post_id, '_chang_lead_age', $age );
	update_post_meta( $post_id, '_chang_lead_payment_choice', $pay );
	update_post_meta( $post_id, '_chang_lead_message', $msg );

	return rest_ensure_response(
		array(
			'success' => true,
			'leadId'  => $post_id,
		)
	);
}

/**
 * GET /wp-json/chang/v1/leads (Admin only)
 */
function chang_handle_get_leads() {
	$posts = get_posts(
		array(
			'post_type'      => 'chang_lead',
			'posts_per_page' => 100,
			'post_status'    => 'publish',
			'orderby'        => 'date',
			'order'          => 'DESC',
		)
	);

	$leads = array();
	foreach ( $posts as $p ) {
		$leads[] = array(
			'id'            => $p->ID,
			'title'         => $p->post_title,
			'phone'         => get_post_meta( $p->ID, '_chang_lead_phone', true ),
			'branch'        => get_post_meta( $p->ID, '_chang_lead_branch', true ),
			'course'        => get_post_meta( $p->ID, '_chang_lead_course', true ),
			'studentAge'    => get_post_meta( $p->ID, '_chang_lead_age', true ),
			'paymentChoice' => get_post_meta( $p->ID, '_chang_lead_payment_choice', true ),
			'message'       => get_post_meta( $p->ID, '_chang_lead_message', true ),
			'createdAt'     => $p->post_date_gmt,
		);
	}

	return rest_ensure_response( $leads );
}
