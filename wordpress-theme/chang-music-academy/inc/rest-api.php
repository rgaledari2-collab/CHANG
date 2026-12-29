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

	// 5. Concerts & multi-photo gallery albums (optional ?branch=abadan|khorramshahr|both)
	register_rest_route(
		'chang/v1',
		'/gallery',
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => function ( WP_REST_Request $request ) {
				$branch = (string) $request->get_param( 'branch' );
				return rest_ensure_response( chang_filter_items_by_branch( chang_get_gallery_from_wp(), $branch ) );
			},
			'permission_callback' => '__return_true',
			'args'                => array(
				'branch' => array(
					'type'              => 'string',
					'sanitize_callback' => 'sanitize_key',
				),
			),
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
	$payload   = chang_get_full_site_payload();
	$courses   = $payload['courses'];
	$teachers  = $payload['teachers'];
	$galleries = $payload['eventsCMS']['galleryItems'] ?? array();

	$response = array();
	foreach ( array( 'khorramshahr', 'abadan' ) as $slug ) {
		$info              = $payload['branches'][ $slug ] ?? array();
		$info['slug']      = $slug;
		$info['courses']   = count( chang_filter_items_by_branch( $courses, $slug ) );
		$info['teachers']  = count( chang_filter_items_by_branch( $teachers, $slug ) );
		$info['galleries'] = count( chang_filter_items_by_branch( $galleries, $slug ) );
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
		$branch_field_map = array(
			'name'        => 'name',
			'city'        => 'city',
			'province'    => 'province',
			'address'     => 'address',
			'phone'       => 'phone',
			'managerName' => 'manager',
			'instagramId' => 'instagram_id',
		);
		foreach ( $branch_map as $slug => $prefix ) {
			if ( ! empty( $params['branches'][ $slug ] ) && is_array( $params['branches'][ $slug ] ) ) {
				$b = $params['branches'][ $slug ];
				foreach ( $branch_field_map as $json_key => $mod_suffix ) {
					if ( isset( $b[ $json_key ] ) ) {
						set_theme_mod( "chang_{$prefix}_{$mod_suffix}", sanitize_text_field( (string) $b[ $json_key ] ) );
					}
				}
			}
		}
	}

	if ( isset( $params['socialLinks'] ) && is_array( $params['socialLinks'] ) ) {
		if ( isset( $params['socialLinks']['eitaaId'] ) ) {
			set_theme_mod( 'chang_eitaa_id', sanitize_text_field( (string) $params['socialLinks']['eitaaId'] ) );
		}
		if ( isset( $params['socialLinks']['eitaa'] ) ) {
			set_theme_mod( 'chang_eitaa_url', esc_url_raw( (string) $params['socialLinks']['eitaa'] ) );
		}
	}

	$sync_section = function ( $section_key, $field_map, $textarea_keys = array(), $asset_keys = array() ) use ( $params ) {
		if ( empty( $params[ $section_key ] ) || ! is_array( $params[ $section_key ] ) ) {
			return;
		}
		$section = $params[ $section_key ];
		foreach ( $field_map as $json_key => $mod_name ) {
			if ( ! array_key_exists( $json_key, $section ) ) {
				continue;
			}
			$val = (string) $section[ $json_key ];
			if ( in_array( $json_key, $asset_keys, true ) ) {
				set_theme_mod( $mod_name, chang_sanitize_asset_or_url( $val ) );
			} elseif ( in_array( $json_key, $textarea_keys, true ) ) {
				set_theme_mod( $mod_name, sanitize_textarea_field( $val ) );
			} else {
				set_theme_mod( $mod_name, sanitize_text_field( $val ) );
			}
		}
	};

	$sync_section(
		'heroCMS',
		array(
			'topBadge'           => 'chang_hero_top_badge',
			'mainTitle'          => 'chang_hero_main_title',
			'subTitle'           => 'chang_hero_subtitle',
			'primaryCtaText'     => 'chang_hero_primary_cta',
			'secondaryCtaText'   => 'chang_hero_secondary_cta',
			'portalSectionLabel' => 'chang_hero_portal_label',
		)
	);
	if ( ! empty( $params['heroCMS']['portalCards'] ) && is_array( $params['heroCMS']['portalCards'] ) ) {
		foreach ( array_values( $params['heroCMS']['portalCards'] ) as $idx => $card ) {
			$i = $idx + 1;
			if ( $i > 7 || ! is_array( $card ) ) {
				continue;
			}
			if ( isset( $card['title'] ) ) {
				set_theme_mod( "chang_portal_{$i}_title", sanitize_text_field( (string) $card['title'] ) );
			}
			if ( isset( $card['subtitle'] ) ) {
				set_theme_mod( "chang_portal_{$i}_subtitle", sanitize_text_field( (string) $card['subtitle'] ) );
			}
			if ( isset( $card['meta'] ) || isset( $card['badge'] ) ) {
				set_theme_mod( "chang_portal_{$i}_meta", sanitize_text_field( (string) ( $card['meta'] ?? $card['badge'] ) ) );
			}
		}
	}

	if ( ! empty( $params['proofStats'] ) && is_array( $params['proofStats'] ) ) {
		foreach ( array_values( $params['proofStats'] ) as $idx => $ps ) {
			$i = $idx + 1;
			if ( $i > 3 || ! is_array( $ps ) ) {
				continue;
			}
			if ( isset( $ps['num'] ) ) {
				set_theme_mod( "chang_proof_{$i}_num", sanitize_text_field( (string) $ps['num'] ) );
			}
			if ( isset( $ps['title'] ) ) {
				set_theme_mod( "chang_proof_{$i}_title", sanitize_text_field( (string) $ps['title'] ) );
			}
			if ( isset( $ps['desc'] ) ) {
				set_theme_mod( "chang_proof_{$i}_desc", sanitize_textarea_field( (string) $ps['desc'] ) );
			}
		}
	}

	$sync_section(
		'coursesCMS',
		array(
			'eyebrow'              => 'chang_courses_eyebrow',
			'titleLine1'           => 'chang_courses_title_1',
			'titleAccent'          => 'chang_courses_title_2',
			'description'          => 'chang_courses_desc',
			'khorramshahrTabLabel' => 'chang_courses_kh_tab',
			'abadanTabLabel'       => 'chang_courses_ab_tab',
			'khorramshahrBio'      => 'chang_courses_kh_bio',
			'abadanBio'            => 'chang_courses_ab_bio',
		),
		array( 'description', 'khorramshahrBio', 'abadanBio' )
	);

	$sync_section(
		'teachersCMS',
		array(
			'eyebrow'              => 'chang_teachers_eyebrow',
			'titleLine1'           => 'chang_teachers_title_1',
			'titleAccent'          => 'chang_teachers_title_2',
			'description'          => 'chang_teachers_desc',
			'khorramshahrTabLabel' => 'chang_teachers_kh_tab',
			'abadanTabLabel'       => 'chang_teachers_ab_tab',
			'khorramshahrNote'     => 'chang_teachers_kh_note',
			'abadanNote'           => 'chang_teachers_ab_note',
			'ctaBannerTitle'       => 'chang_teachers_cta_title',
			'ctaBannerDesc'        => 'chang_teachers_cta_desc',
		),
		array( 'description', 'khorramshahrNote', 'abadanNote', 'ctaBannerDesc' )
	);

	$sync_section(
		'storyCMS',
		array(
			'eyebrow'           => 'chang_story_eyebrow',
			'titleLine1'        => 'chang_story_title_1',
			'titleAccent'       => 'chang_story_title_2',
			'leadParagraph'     => 'chang_story_lead',
			'secondParagraph'   => 'chang_story_second',
			'mainImage'         => 'chang_story_main_image',
			'imageCaptionTitle' => 'chang_story_caption_title',
			'imageCaptionSub'   => 'chang_story_caption_sub',
			'plate2Image'       => 'chang_story_plate2_image',
			'plate2Caption'     => 'chang_story_plate2_caption',
			'plate3Image'       => 'chang_story_plate3_image',
			'pullQuote'         => 'chang_story_pull_quote',
			'pullQuoteAuthor'   => 'chang_story_pull_quote_author',
			'eraStart'          => 'chang_story_era_start',
			'eraEnd'            => 'chang_story_era_end',
			'eraCaption'        => 'chang_story_era_caption',
			'commitmentTitle'   => 'chang_story_commitment_title',
			'timelineEyebrow'   => 'chang_story_tl_eyebrow',
			'timelineTitle'     => 'chang_story_tl_title',
			'timelineSubtitle'  => 'chang_story_tl_subtitle',
		),
		array( 'leadParagraph', 'secondParagraph', 'pullQuote', 'timelineSubtitle' ),
		array( 'mainImage', 'plate2Image', 'plate3Image' )
	);
	if ( ! empty( $params['storyCMS']['timeline'] ) && is_array( $params['storyCMS']['timeline'] ) ) {
		foreach ( array_values( $params['storyCMS']['timeline'] ) as $idx => $tl ) {
			$i = $idx + 1;
			if ( $i > 4 || ! is_array( $tl ) ) {
				continue;
			}
			if ( isset( $tl['year'] ) ) {
				set_theme_mod( "chang_tl_{$i}_year", sanitize_text_field( (string) $tl['year'] ) );
			}
			if ( isset( $tl['title'] ) ) {
				set_theme_mod( "chang_tl_{$i}_title", sanitize_text_field( (string) $tl['title'] ) );
			}
			if ( isset( $tl['desc'] ) ) {
				set_theme_mod( "chang_tl_{$i}_desc", sanitize_textarea_field( (string) $tl['desc'] ) );
			}
		}
	}

	$sync_section(
		'manifestoCMS',
		array(
			'eyebrow'        => 'chang_manifesto_eyebrow',
			'titleLine1'     => 'chang_manifesto_title_1',
			'titleAccent'    => 'chang_manifesto_title_2',
			'leadQuote'      => 'chang_manifesto_quote',
			'image'          => 'chang_manifesto_image',
			'imageBadgeYear' => 'chang_manifesto_badge_year',
			'imageCaption'   => 'chang_manifesto_image_caption',
		),
		array( 'leadQuote', 'imageCaption' ),
		array( 'image' )
	);
	if ( ! empty( $params['manifestoCMS']['pillars'] ) && is_array( $params['manifestoCMS']['pillars'] ) ) {
		foreach ( array_values( $params['manifestoCMS']['pillars'] ) as $idx => $pil ) {
			$i = $idx + 1;
			if ( $i > 3 || ! is_array( $pil ) ) {
				continue;
			}
			if ( isset( $pil['num'] ) ) {
				set_theme_mod( "chang_pil_{$i}_num", sanitize_text_field( (string) $pil['num'] ) );
			}
			if ( isset( $pil['title'] ) ) {
				set_theme_mod( "chang_pil_{$i}_title", sanitize_text_field( (string) $pil['title'] ) );
			}
			if ( isset( $pil['subtitle'] ) ) {
				set_theme_mod( "chang_pil_{$i}_subtitle", sanitize_text_field( (string) $pil['subtitle'] ) );
			}
			if ( isset( $pil['description'] ) ) {
				set_theme_mod( "chang_pil_{$i}_desc", sanitize_textarea_field( (string) $pil['description'] ) );
			}
		}
	}

	$sync_section(
		'statsCMS',
		array(
			'eyebrow'       => 'chang_stats_eyebrow',
			'title'         => 'chang_stats_title',
			'subtitle'      => 'chang_stats_subtitle',
			'itemNote'      => 'chang_stats_item_note',
			'colophonRight' => 'chang_stats_colophon_right',
			'colophonLeft'  => 'chang_stats_colophon_left',
		),
		array( 'subtitle' )
	);
	if ( ! empty( $params['statsCMS']['items'] ) && is_array( $params['statsCMS']['items'] ) ) {
		foreach ( array_values( $params['statsCMS']['items'] ) as $idx => $st ) {
			$i = $idx + 1;
			if ( $i > 4 || ! is_array( $st ) ) {
				continue;
			}
			if ( isset( $st['target'] ) ) {
				set_theme_mod( "chang_stat_{$i}_target", max( 0, (int) $st['target'] ) );
			}
			if ( isset( $st['suffix'] ) ) {
				set_theme_mod( "chang_stat_{$i}_suffix", sanitize_text_field( (string) $st['suffix'] ) );
			}
			if ( isset( $st['label'] ) ) {
				set_theme_mod( "chang_stat_{$i}_label", sanitize_text_field( (string) $st['label'] ) );
			}
			if ( isset( $st['subtext'] ) ) {
				set_theme_mod( "chang_stat_{$i}_sub", sanitize_text_field( (string) $st['subtext'] ) );
			}
		}
	}

	$sync_section(
		'eventsCMS',
		array(
			'eyebrow'             => 'chang_ev_eyebrow',
			'titleLine1'          => 'chang_ev_title_1',
			'titleAccent'         => 'chang_ev_title_2',
			'description'         => 'chang_ev_desc',
			'featuredBadge1'      => 'chang_ev_featured_badge_1',
			'featuredBadge2'      => 'chang_ev_featured_badge_2',
			'featuredTitle'       => 'chang_ev_featured_title',
			'featuredDescription' => 'chang_ev_featured_desc',
			'featuredDate'        => 'chang_ev_featured_date',
			'featuredLocation'    => 'chang_ev_featured_loc',
			'featuredImage'       => 'chang_ev_featured_img',
			'videoBadge'          => 'chang_ev_video_badge',
			'videoTitle'          => 'chang_ev_video_title',
			'videoSubtitle'       => 'chang_ev_video_sub',
			'videoDuration'       => 'chang_ev_video_duration',
			'videoEmbedUrl'       => 'chang_ev_video_url',
			'videoPosterImage'    => 'chang_ev_video_poster',
			'galleryEyebrow'      => 'chang_ev_gallery_eyebrow',
			'galleryTitle'        => 'chang_ev_gallery_title',
			'gallerySubtitle'     => 'chang_ev_gallery_subtitle',
		),
		array( 'description', 'featuredDescription', 'videoSubtitle', 'gallerySubtitle' ),
		array( 'featuredImage', 'videoEmbedUrl', 'videoPosterImage' )
	);

	$sync_section(
		'contactCMS',
		array(
			'eyebrow'          => 'chang_contact_eyebrow',
			'titleLine1'       => 'chang_contact_title_1',
			'titleAccent'      => 'chang_contact_title_2',
			'description'      => 'chang_contact_desc',
			'workingHoursText' => 'chang_working_hours',
			'formStep1Title'   => 'chang_contact_step_1',
			'formStep2Title'   => 'chang_contact_step_2',
		),
		array( 'description' )
	);

	$sync_section(
		'paymentCMS',
		array(
			'eyebrow'       => 'chang_gw_eyebrow',
			'titleLine1'    => 'chang_gw_title_1',
			'titleAccent'   => 'chang_gw_title_2',
			'description'   => 'chang_gw_desc',
			'placementDesc' => 'chang_gw_placement_desc',
		),
		array( 'description', 'placementDesc' )
	);

	$sync_section(
		'footerCMS',
		array(
			'slogan'               => 'chang_footer_slogan',
			'aboutText'            => 'chang_footer_about',
			'copyrightText'        => 'chang_footer_copyright',
			'licenseBadgeTitle'    => 'chang_footer_license_title',
			'licenseBadgeSubtitle' => 'chang_footer_license_sub',
			'locationSummary'      => 'chang_footer_location_summary',
		),
		array( 'aboutText', 'copyrightText' )
	);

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
	$type   = sanitize_key( $params['type'] ?? 'consultation' );
	if ( ! in_array( $type, array( 'consultation', 'registration' ), true ) ) {
		$type = 'consultation';
	}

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
	update_post_meta( $post_id, '_chang_lead_type', $type );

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
			'type'          => get_post_meta( $p->ID, '_chang_lead_type', true ) ?: 'consultation',
			'createdAt'     => $p->post_date_gmt,
		);
	}

	return rest_ensure_response( $leads );
}
