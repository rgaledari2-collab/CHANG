<?php
/**
 * Chang Music Academy — WordPress Theme Functions & Complete CMS Engine
 *
 * Registers:
 * 1. Custom Post Types:
 *    - chang_course (سازها و دوره‌ها به تفکیک شعبه خرمشهر و آبادان)
 *    - chang_teacher (اساتید به تفکیک شعبه خرمشهر و آبادان)
 *    - chang_gallery (گالری تصاویر کنسرت‌ها و اجراها)
 *    - chang_lead (درخواست‌های مشاوره و تعیین سطح دریافتی)
 * 2. WordPress Customizer Panels & Controls (inc/customizer.php)
 * 3. Custom Meta Boxes & Admin Columns (inc/meta-boxes.php)
 * 4. Automatic Default Data Seeder (inc/seeder.php)
 * 5. REST API Endpoints:
 *    - GET  /wp-json/chang/v1/config (Full site data for React frontend)
 *    - POST /wp-json/chang/v1/leads  (Saves student consultation leads in wp-admin)
 *
 * @package ChangMusicAcademy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'CHANG_THEME_VERSION', '3.0.0' );
define( 'CHANG_THEME_DIR', get_template_directory() );
define( 'CHANG_THEME_URI', get_template_directory_uri() );

require_once CHANG_THEME_DIR . '/inc/meta-boxes.php';
require_once CHANG_THEME_DIR . '/inc/customizer.php';
require_once CHANG_THEME_DIR . '/inc/seeder.php';
require_once CHANG_THEME_DIR . '/inc/rest-api.php';
require_once CHANG_THEME_DIR . '/inc/elementor-widgets.php';

/**
 * Theme Setup (WordPress Block Editor & Elementor Full Support)
 */
function chang_theme_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'custom-logo', array( 'flex-height' => true, 'flex-width' => true ) );
	add_theme_support( 'align-wide' );
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'elementor' );
	add_theme_support(
		'html5',
		array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' )
	);

	register_nav_menus(
		array(
			'primary'         => 'منوی اصلی هدر آموزشگاه چنگ',
			'footer_sections' => 'فهرست بخش‌های فوتر',
			'footer_branches' => 'فهرست شعب خرمشهر و آبادان (فوتر)',
		)
	);
}
add_action( 'after_setup_theme', 'chang_theme_setup' );

/**
 * Register Custom Post Types for Courses, Teachers, Gallery & Consultation Leads
 */
function chang_register_post_types() {
	// 1. Courses CPT (سازها و دوره‌های آموزشی - خرمشهر و آبادان)
	register_post_type(
		'chang_course',
		array(
			'labels'       => array(
				'name'               => 'سازها و دوره‌ها (۲ شعبه)',
				'singular_name'      => 'دوره آموزشی',
				'add_new'            => 'افزودن دوره جدید',
				'add_new_item'       => 'افزودن ساز یا دوره آموزشی جدید (خرمشهر / آبادان)',
				'edit_item'          => 'ویرایش دوره آموزشی',
				'new_item'           => 'دوره جدید',
				'view_item'          => 'مشاهده دوره',
				'search_items'       => 'جستجوی دوره‌ها',
				'not_found'          => 'هیچ دوره‌ای یافت نشد',
				'menu_name'          => 'سازها و دوره‌ها (۲ شعبه)',
			),
			'public'       => true,
			'has_archive'  => false,
			'menu_icon'    => 'dashicons-playlist-audio',
			'menu_position'=> 5,
			'supports'     => array( 'title', 'editor', 'thumbnail', 'page-attributes' ),
			'show_in_rest' => true,
		)
	);

	// 2. Teachers CPT (اساتید شعبه خرمشهر و آبادان)
	register_post_type(
		'chang_teacher',
		array(
			'labels'       => array(
				'name'               => 'اساتید (خرمشهر و آبادان)',
				'singular_name'      => 'استاد',
				'add_new'            => 'افزودن استاد جدید',
				'add_new_item'       => 'افزودن استاد جدید (شعبه خرمشهر / آبادان)',
				'edit_item'          => 'ویرایش مشخصات استاد',
				'new_item'           => 'استاد جدید',
				'view_item'          => 'مشاهده استاد',
				'search_items'       => 'جستجوی اساتید',
				'not_found'          => 'هیچ استادی یافت نشد',
				'menu_name'          => 'اساتید (۲ شعبه)',
			),
			'public'       => true,
			'has_archive'  => false,
			'menu_icon'    => 'dashicons-welcome-learn-more',
			'menu_position'=> 6,
			'supports'     => array( 'title', 'editor', 'thumbnail', 'page-attributes' ),
			'show_in_rest' => true,
		)
	);

	// 3. Concerts & Multi-Photo Galleries CPT (کنسرت‌ها و گالری‌های چندتصویری)
	register_post_type(
		'chang_gallery',
		array(
			'labels'        => array(
				'name'          => 'کنسرت‌ها و گالری‌ها',
				'singular_name' => 'کنسرت / گالری',
				'add_new'       => 'افزودن کنسرت یا گالری',
				'add_new_item'  => 'افزودن کنسرت یا آلبوم جدید',
				'edit_item'     => 'ویرایش کنسرت و آلبوم تصاویر',
				'menu_name'     => 'کنسرت‌ها و گالری‌ها',
			),
			'public'        => true,
			'has_archive'   => false,
			'menu_icon'     => 'dashicons-format-gallery',
			'menu_position' => 7,
			'supports'      => array( 'title', 'editor', 'excerpt', 'thumbnail', 'page-attributes' ),
			'show_in_rest'  => true,
		)
	);

	// 4. Student Consultation Leads CPT (درخواست‌های تعیین سطح و مشاوره)
	register_post_type(
		'chang_lead',
		array(
			'labels'       => array(
				'name'          => 'درخواست‌های تعیین سطح',
				'singular_name' => 'درخواست تعیین سطح',
				'edit_item'     => 'مشاهده جزئیات متقاضی',
				'menu_name'     => 'درخواست‌های تعیین سطح',
			),
			'public'       => false,
			'show_ui'      => true,
			'menu_icon'    => 'dashicons-id-alt',
			'menu_position'=> 8,
			'supports'     => array( 'title' ),
		)
	);
}
add_action( 'init', 'chang_register_post_types' );

/**
 * Register Custom Taxonomy: chang_branch (شعب خرمشهر و آبادان)
 * Shared across courses, teachers, and concert gallery items.
 */
function chang_register_branch_taxonomy() {
	register_taxonomy(
		'chang_branch',
		array( 'chang_course', 'chang_teacher', 'chang_gallery' ),
		array(
			'labels'            => array(
				'name'          => 'شعب آموزشگاه (آبادان / خرمشهر)',
				'singular_name' => 'شعبه',
				'search_items'  => 'جستجوی شعبه',
				'all_items'     => 'همه شعب',
				'edit_item'     => 'ویرایش شعبه',
				'update_item'   => 'به‌روزرسانی شعبه',
				'add_new_item'  => 'افزودن شعبه جدید',
				'menu_name'     => 'شعب (آبادان / خرمشهر)',
			),
			'hierarchical'      => true,
			'public'            => true,
			'show_ui'           => true,
			'show_admin_column' => true,
			'show_in_rest'      => true,
			'rewrite'           => array( 'slug' => 'branch' ),
		)
	);

	// Ensure default branch terms exist
	if ( ! term_exists( 'abadan', 'chang_branch' ) ) {
		wp_insert_term( 'شعبه آبادان', 'chang_branch', array( 'slug' => 'abadan' ) );
	}
	if ( ! term_exists( 'khorramshahr', 'chang_branch' ) ) {
		wp_insert_term( 'شعبه خرمشهر', 'chang_branch', array( 'slug' => 'khorramshahr' ) );
	}
}
add_action( 'init', 'chang_register_branch_taxonomy', 11 );

/**
 * Query All Courses from WordPress Database (or fallback to seed)
 */
function chang_get_courses_from_wp() {
	$posts = get_posts(
		array(
			'post_type'      => 'chang_course',
			'posts_per_page' => -1,
			'post_status'    => 'publish',
			'orderby'        => array( 'menu_order' => 'ASC', 'date' => 'ASC' ),
		)
	);

	if ( empty( $posts ) ) {
		return chang_get_default_courses_seed();
	}

	$courses = array();
	foreach ( $posts as $p ) {
		$thumb_url = get_the_post_thumbnail_url( $p->ID, 'large' );
		if ( ! $thumb_url ) {
			$fallback  = get_post_meta( $p->ID, '_chang_course_image_fallback', true ) ?: 'images/course-piano.webp';
			$fallback  = preg_replace( '/\.jpg$/i', '.webp', (string) $fallback );
			$thumb_url = chang_resolve_asset_url( $fallback );
		}

		$raw_bullets = get_post_meta( $p->ID, '_chang_course_bullets', true );
		$bullets     = array_values( array_filter( array_map( 'trim', explode( "\n", (string) $raw_bullets ) ) ) );

		$raw_syllabus = get_post_meta( $p->ID, '_chang_course_syllabus', true );
		$syllabus     = array();
		$lines        = array_filter( array_map( 'trim', explode( "\n", (string) $raw_syllabus ) ) );
		foreach ( $lines as $idx => $line ) {
			$parts      = array_map( 'trim', explode( '|', $line, 2 ) );
			$syllabus[] = array(
				'id'    => 'm-' . $p->ID . '-' . $idx,
				'title' => $parts[0],
				'desc'  => $parts[1] ?? '',
			);
		}

		$age_range = get_post_meta( $p->ID, '_chang_course_age_range', true ) ?: 'همه سنین';

		$courses[] = array(
			'id'             => 'wp-course-' . $p->ID,
			'title'          => $p->post_title,
			'category'       => get_post_meta( $p->ID, '_chang_course_category', true ) ?: 'سازهای تخصصی',
			'branch'         => get_post_meta( $p->ID, '_chang_course_branch', true ) ?: 'khorramshahr',
			'branchSchedule' => get_post_meta( $p->ID, '_chang_course_schedule', true ) ?: '',
			'instructorName' => get_post_meta( $p->ID, '_chang_course_instructor', true ) ?: '',
			'shortDesc'      => wp_strip_all_tags( $p->post_content ),
			'description'    => wp_strip_all_tags( $p->post_content ),
			'bullets'        => $bullets,
			'ageRange'       => $age_range,
			'ageGroup'       => $age_range,
			'level'          => get_post_meta( $p->ID, '_chang_course_level', true ) ?: 'مقدماتی تا عالی',
			'instrumentType' => get_post_meta( $p->ID, '_chang_course_instrument_type', true ) ?: 'keyboard',
			'tuitionFee'     => (int) ( get_post_meta( $p->ID, '_chang_course_tuition', true ) ?: 2450000 ),
			'sessionCount'   => (int) ( get_post_meta( $p->ID, '_chang_course_sessions', true ) ?: 10 ),
			'image'          => $thumb_url,
			'syllabus'       => $syllabus,
		);
	}

	return $courses;
}

/**
 * Query All Teachers from WordPress Database (or fallback to seed)
 */
function chang_get_teachers_from_wp() {
	$posts = get_posts(
		array(
			'post_type'      => 'chang_teacher',
			'posts_per_page' => -1,
			'post_status'    => 'publish',
			'orderby'        => array( 'menu_order' => 'ASC', 'date' => 'ASC' ),
		)
	);

	if ( empty( $posts ) ) {
		return chang_get_default_teachers_seed();
	}

	$teachers = array();
	foreach ( $posts as $p ) {
		$thumb_url = get_the_post_thumbnail_url( $p->ID, 'large' );
		if ( ! $thumb_url ) {
			$fallback  = get_post_meta( $p->ID, '_chang_teacher_image_fallback', true ) ?: 'images/teacher-siavash.webp';
			$thumb_url = chang_resolve_asset_url( $fallback );
		}

		$raw_records = get_post_meta( $p->ID, '_chang_teacher_records', true );
		$records     = array_values( array_filter( array_map( 'trim', explode( "\n", (string) $raw_records ) ) ) );

		$teachers[] = array(
			'id'              => 'wp-teacher-' . $p->ID,
			'name'            => $p->post_title,
			'role'            => get_post_meta( $p->ID, '_chang_teacher_role', true ) ?: 'مدرس تخصصی ساز',
			'specialty'       => get_post_meta( $p->ID, '_chang_teacher_specialty', true ) ?: wp_strip_all_tags( $p->post_content ),
			'branch'          => get_post_meta( $p->ID, '_chang_teacher_branch', true ) ?: 'khorramshahr',
			'attendanceDays'  => get_post_meta( $p->ID, '_chang_teacher_attendance', true ) ?: '',
			'image'           => $thumb_url,
			'experienceYears' => (int) ( get_post_meta( $p->ID, '_chang_teacher_experience', true ) ?: 12 ),
			'education'       => get_post_meta( $p->ID, '_chang_teacher_education', true ) ?: '',
			'pedagogy'        => get_post_meta( $p->ID, '_chang_teacher_pedagogy', true ) ?: '',
			'stageRecords'    => $records,
			'courseName'      => get_post_meta( $p->ID, '_chang_teacher_course_name', true ) ?: '',
		);
	}

	return $teachers;
}

/**
 * Enqueue native WordPress Media Library uploader on chang_gallery admin screens.
 */
function chang_enqueue_gallery_admin_assets( $hook ) {
	if ( ! in_array( $hook, array( 'post.php', 'post-new.php' ), true ) ) {
		return;
	}
	$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
	if ( $screen && 'chang_gallery' === $screen->post_type ) {
		wp_enqueue_media();
	}
}
add_action( 'admin_enqueue_scripts', 'chang_enqueue_gallery_admin_assets' );

/**
 * Query Concert / Gallery Albums from WordPress Database with optimized image sizes.
 */
function chang_get_gallery_from_wp() {
	$posts = get_posts(
		array(
			'post_type'      => 'chang_gallery',
			'posts_per_page' => -1,
			'post_status'    => 'publish',
			'orderby'        => array( 'menu_order' => 'ASC', 'date' => 'DESC' ),
		)
	);

	if ( empty( $posts ) ) {
		return array(
			array(
				'id'          => 'gal-1',
				'title'       => 'رسیتال پیانو و زهی — سالن اصلی خرمشهر',
				'category'    => 'موسیقی کلاسیک',
				'date'        => 'پاییز ۱۴۰۳',
				'location'    => 'شعبه خرمشهر',
				'branch'      => 'khorramshahr',
				'description' => 'اجرای تکنوازی پیانو، دوئت ویولن و رسیتال هنرجویان دوره متوسطه و عالی در سالن آکوستیک خرمشهر.',
				'image'       => 'images/event-piano-strings.webp',
				'photos'      => array(
					array( 'id' => 'gal-1-p1', 'src' => 'images/event-piano-strings.webp', 'thumb' => 'images/event-piano-strings_480.webp', 'caption' => 'اجرای صحنه‌ای بخش پیانو و زهی' ),
					array( 'id' => 'gal-1-p2', 'src' => 'images/story-archive-hall.webp', 'thumb' => 'images/story-archive-hall_480.webp', 'caption' => 'فضای سالن اصلی پیش از آغاز رسیتال' ),
				),
			),
			array(
				'id'          => 'gal-2',
				'title'       => 'همنوازی تار، سنتور و کمانچه',
				'category'    => 'موسیقی دستگاهی ایران',
				'date'        => 'تابستان ۱۴۰۳',
				'location'    => 'شعبه خرمشهر',
				'branch'      => 'khorramshahr',
				'description' => 'شب موسیقی اصیل ایرانی با حضور آنسامبل سازهای زهی و مضرابی شعبه مرکزی خرمشهر.',
				'image'       => 'images/event-persian-ensemble.webp',
				'photos'      => array(
					array( 'id' => 'gal-2-p1', 'src' => 'images/event-persian-ensemble.webp', 'thumb' => 'images/event-persian-ensemble_480.webp', 'caption' => 'همنوازی گروه سازهای ایرانی روی صحنه خرمشهر' ),
					array( 'id' => 'gal-2-p2', 'src' => 'images/course-tar.webp', 'thumb' => 'images/course-tar_480.webp', 'caption' => 'بخش تکنوازی تار در دستگاه شور' ),
				),
			),
			array(
				'id'          => 'gal-3',
				'title'       => 'جشنواره پایان ترم ارکستر کودکان اُرف',
				'category'    => 'دپارتمان کودک',
				'date'        => 'بهار ۱۴۰۳',
				'location'    => 'شعبه آبادان و خرمشهر',
				'branch'      => 'both',
				'description' => 'اجرای شاد و گروهی هنرجویان خردسال و کودک در حضور خانواده‌ها.',
				'image'       => 'images/event-kids-orff.webp',
				'photos'      => array(
					array( 'id' => 'gal-3-p1', 'src' => 'images/event-kids-orff.webp', 'thumb' => 'images/event-kids-orff_480.webp', 'caption' => 'اجرای نهایی ارکستر کودکان اُرف دو شعبه' ),
					array( 'id' => 'gal-3-p2', 'src' => 'images/course-orff.webp', 'thumb' => 'images/course-orff_480.webp', 'caption' => 'کارگاه ریتم‌خوانی و تمرین گروهی' ),
				),
			),
			array(
				'id'          => 'gal-4',
				'title'       => 'کنسرت کوارتت گیتار فلامنکو و کلاسیک',
				'category'    => 'دپارتمان گیتار',
				'date'        => 'زمستان ۱۴۰۲',
				'location'    => 'شعبه آبادان',
				'branch'      => 'abadan',
				'description' => 'اجرای قطعات کلاسیک و فلامنکو توسط هنرجویان برتر دپارتمان گیتار و کوبه‌ای شعبه آبادان.',
				'image'       => 'images/event-guitar-quartet.webp',
				'photos'      => array(
					array( 'id' => 'gal-4-p1', 'src' => 'images/event-guitar-quartet.webp', 'thumb' => 'images/event-guitar-quartet_480.webp', 'caption' => 'کوارتت گیتار شعبه آبادان' ),
					array( 'id' => 'gal-4-p2', 'src' => 'images/course-guitar.webp', 'thumb' => 'images/course-guitar_480.webp', 'caption' => 'بخش تکنوازی گیتار کلاسیک و فلامنکو' ),
				),
			),
		);
	}

	$items = array();
	foreach ( $posts as $p ) {
		$thumb_id    = get_post_thumbnail_id( $p->ID );
		$cover_large = $thumb_id ? wp_get_attachment_image_url( $thumb_id, 'large' ) : '';
		$cover_med   = $thumb_id ? wp_get_attachment_image_url( $thumb_id, 'medium' ) : '';

		$raw_photos = get_post_meta( $p->ID, '_chang_gallery_photos', true );
		$decoded    = is_string( $raw_photos ) ? json_decode( $raw_photos, true ) : null;
		$photos     = array();
		$seen_srcs  = array();

		if ( is_array( $decoded ) ) {
			foreach ( $decoded as $entry ) {
				if ( ! is_array( $entry ) ) {
					continue;
				}
				$att_id  = isset( $entry['id'] ) ? (int) $entry['id'] : 0;
				$caption = isset( $entry['caption'] ) ? sanitize_text_field( (string) $entry['caption'] ) : '';
				if ( $att_id > 0 ) {
					$src_url   = wp_get_attachment_image_url( $att_id, 'large' );
					$thumb_url = wp_get_attachment_image_url( $att_id, 'medium' );
					if ( $src_url && ! isset( $seen_srcs[ $src_url ] ) ) {
						$seen_srcs[ $src_url ] = true;
						$photos[]              = array(
							'id'      => 'wp-att-' . $att_id,
							'src'     => $src_url,
							'thumb'   => $thumb_url ?: $src_url,
							'caption' => $caption ?: $p->post_title,
						);
					}
				} elseif ( ! empty( $entry['src'] ) ) {
					$clean_raw  = chang_sanitize_asset_or_url( (string) $entry['src'] );
					$custom_src = chang_resolve_asset_url( $clean_raw );
					if ( $custom_src && ! isset( $seen_srcs[ $custom_src ] ) ) {
						$seen_srcs[ $custom_src ] = true;
						$thumb_raw                = ! empty( $entry['thumb'] ) ? chang_sanitize_asset_or_url( (string) $entry['thumb'] ) : '';
						$thumb_resolved           = $thumb_raw ? chang_resolve_asset_url( $thumb_raw ) : $custom_src;
						$photos[]                 = array(
							'id'      => 'wp-url-' . count( $photos ),
							'src'     => $custom_src,
							'thumb'   => $thumb_resolved,
							'caption' => $caption ?: $p->post_title,
						);
					}
				}
			}
		}

		// Use real featured image as cover when set, otherwise fall back to first album photo
		if ( ! $cover_large ) {
			if ( ! empty( $photos ) ) {
				$cover_large = $photos[0]['src'];
				$cover_med   = $photos[0]['thumb'] ?? $cover_large;
			} else {
				$cover_large = chang_resolve_asset_url( 'images/event-piano-strings.webp' );
				$cover_med   = chang_resolve_asset_url( 'images/event-piano-strings_480.webp' );
			}
		} elseif ( ! isset( $seen_srcs[ $cover_large ] ) ) {
			// Ensure WordPress featured image is always the first slide if not already in album
			array_unshift(
				$photos,
				array(
					'id'      => 'wp-att-' . $thumb_id,
					'src'     => $cover_large,
					'thumb'   => $cover_med ?: $cover_large,
					'caption' => $p->post_title,
				)
			);
		}

		if ( empty( $photos ) ) {
			$photos[] = array(
				'id'      => 'wp-cover-' . $p->ID,
				'src'     => $cover_large,
				'thumb'   => $cover_med ?: $cover_large,
				'caption' => $p->post_title,
			);
		}

		$branch = get_post_meta( $p->ID, '_chang_gallery_branch', true );
		if ( ! in_array( $branch, array( 'khorramshahr', 'abadan', 'both' ), true ) ) {
			$branch_terms = wp_get_post_terms( $p->ID, 'chang_branch', array( 'fields' => 'slugs' ) );
			if ( ! is_wp_error( $branch_terms ) && count( $branch_terms ) >= 2 ) {
				$branch = 'both';
			} elseif ( ! is_wp_error( $branch_terms ) && in_array( 'abadan', $branch_terms, true ) ) {
				$branch = 'abadan';
			} else {
				$loc_fallback = get_post_meta( $p->ID, '_chang_gallery_location', true );
				if ( $loc_fallback && false !== strpos( $loc_fallback, 'آبادان' ) && false !== strpos( $loc_fallback, 'خرمشهر' ) ) {
					$branch = 'both';
				} elseif ( $loc_fallback && false !== strpos( $loc_fallback, 'آبادان' ) ) {
					$branch = 'abadan';
				} else {
					$branch = 'khorramshahr';
				}
			}
		}

		$raw_desc = $p->post_excerpt ? $p->post_excerpt : wp_trim_words( wp_strip_all_tags( $p->post_content ), 34, '...' );

		$items[] = array(
			'id'          => 'wp-gal-' . $p->ID,
			'title'       => $p->post_title,
			'category'    => get_post_meta( $p->ID, '_chang_gallery_category', true ) ?: 'رسیتال فصلی',
			'date'        => get_post_meta( $p->ID, '_chang_gallery_date', true ) ?: '۱۴۰۳',
			'location'    => get_post_meta( $p->ID, '_chang_gallery_location', true ) ?: 'شعبه خرمشهر',
			'branch'      => $branch,
			'description' => $raw_desc,
			'image'       => $cover_large,
			'photos'      => $photos,
			'isFeatured'  => '1' === get_post_meta( $p->ID, '_chang_gallery_featured', true ),
		);
	}
	return $items;
}

/**
 * Safely sanitize either a full URL or a relative theme asset path (images/foo.webp).
 * Prevents esc_url_raw() from corrupting relative paths into "http://images/foo.webp".
 */
function chang_sanitize_asset_or_url( $raw ) {
	$trimmed = trim( (string) $raw );
	if ( '' === $trimmed ) {
		return '';
	}
	if (
		0 === strpos( $trimmed, 'http://' ) ||
		0 === strpos( $trimmed, 'https://' )
	) {
		return esc_url_raw( $trimmed );
	}
	if ( 0 === strpos( $trimmed, '/wp-content/' ) ) {
		return sanitize_text_field( $trimmed );
	}
	// Strip dangerous schemes or traversal from relative paths
	$clean = preg_replace( '#^[a-zA-Z][a-zA-Z0-9+.-]*:#', '', $trimmed );
	$clean = str_replace( array( '..', '\\' ), '', (string) $clean );
	return ltrim( preg_replace( '#^\./#', '', $clean ), '/' );
}

/**
 * Resolve theme-local asset paths (images / videos) reliably inside WordPress.
 */
function chang_resolve_asset_url( $path ) {
	$trimmed = trim( (string) $path );
	if ( '' === $trimmed ) {
		return '';
	}
	if (
		0 === strpos( $trimmed, 'http://' ) ||
		0 === strpos( $trimmed, 'https://' ) ||
		0 === strpos( $trimmed, 'data:' ) ||
		0 === strpos( $trimmed, '/wp-content/' )
	) {
		return $trimmed;
	}
	$clean = ltrim( preg_replace( '#^\./#', '', $trimmed ), '/' );
	if ( file_exists( CHANG_THEME_DIR . '/assets/' . $clean ) ) {
		return CHANG_THEME_URI . '/assets/' . $clean;
	}
	return CHANG_THEME_URI . '/' . $clean;
}

/**
 * Build Complete Site Configuration Payload from WordPress Database & Customizer
 */
function chang_get_full_site_payload() {
	$kh_insta_id = get_theme_mod( 'chang_kh_instagram_id', 'chang_khorramshahr' );
	$ab_insta_id = get_theme_mod( 'chang_ab_instagram_id', 'chang_abadan' );
	$phone       = get_theme_mod( 'chang_phone', '09359352738' );

	$portal_nums = array( 1 => '۰۱', 2 => '۰۲', 3 => '۰۳', 4 => '۰۴', 5 => '۰۵', 6 => '۰۶', 7 => '۰۷' );
	$portal_ids  = array( 1 => 'courses', 2 => 'teachers', 3 => 'gateway', 4 => 'story', 5 => 'stats', 6 => 'events', 7 => 'contact' );
	$portal_defs = array(
		1 => array( 'سازها و دوره‌های آموزشی', 'برنامه کلاسی مجزای شعبه خرمشهر و شعبه آبادان + استعلام شهریه', '۱۲ دپارتمان فعال در دو شعبه' ),
		2 => array( 'اساتید و هیئت علمی', 'معرفی اساتید شعبه خرمشهر و شعبه آبادان، روزهای حضور و سوابق صحنه‌ای', '۲۵+ استاد برجسته دانشگاهی' ),
		3 => array( 'پرداخت آنلاین شهریه', 'پرداخت شهریه ترم و واریز بیعانه تعیین سطح به تفکیک شعبه', 'پرداخت امن شاپرک' ),
		4 => array( 'پیشینه، منشور و آمار چنگ', 'روایت ۱۹ سال فعالیت مستمر از ۱۳۸۵ تا امروز و استانداردهای آموزشی ما', 'تأسیس ۱۳۸۵ • خرمشهر و آبادان' ),
		5 => array( 'شاخص‌ها و آمار رسمی', 'کارنامه آموزشی و دست‌آوردهای هنرجویان در دو شعبه', 'کارنامه رسمی' ),
		6 => array( 'کنسرت‌ها و گالری اجراها', 'آرشیو رسیتال‌های فصلی، ویدیوی صحنه و آلبوم‌های تصویری', 'بیش از ۴۵ رسیتال رسمی' ),
		7 => array( 'ثبت‌نام، تعیین سطح و آدرس شعب', 'رزرو آنلاین جلسه معارفه، آدرس شعب خرمشهر و آبادان و تماس مستقیم', 'پاسخگویی همه‌روزه ۱۶ تا ۲۱' ),
	);
	$portal_cards = array();
	for ( $i = 1; $i <= 7; $i++ ) {
		$portal_cards[] = array(
			'id'       => $portal_ids[ $i ],
			'num'      => $portal_nums[ $i ],
			'title'    => get_theme_mod( "chang_portal_{$i}_title", $portal_defs[ $i ][0] ),
			'subtitle' => get_theme_mod( "chang_portal_{$i}_subtitle", $portal_defs[ $i ][1] ),
			'meta'     => get_theme_mod( "chang_portal_{$i}_meta", $portal_defs[ $i ][2] ),
			'badge'    => get_theme_mod( "chang_portal_{$i}_meta", $portal_defs[ $i ][2] ),
		);
	}

	$proof_defs = array(
		1 => array( '۱۹ سال', 'سابقه درخشان آموزشی (از ۱۳۸۵)', 'نزدیک به دو دهه فعالیت مستمر و رسمی در تربیت نسل‌های پیاپی نوازندگان خرمشهر و آبادان.' ),
		2 => array( '۲ شعبه', 'حضور فعال در خرمشهر و آبادان', 'دسترسی آسان هنرجویان هر دو شهر به پلاتوهای آکوستیک، سازهای استاندارد و کادر آموزشی مجزا.' ),
		3 => array( '+۱۲۰۰', 'هنرجوی فعال و فارغ‌التحصیل صحنه', 'برگزاری منظم رسیتال‌های فصلی برای تجربه واقعی صحنه و دریافت گواهی پایان دوره.' ),
	);
	$proof_stats = array();
	for ( $i = 1; $i <= 3; $i++ ) {
		$proof_stats[] = array(
			'id'    => "ps-{$i}",
			'num'   => get_theme_mod( "chang_proof_{$i}_num", $proof_defs[ $i ][0] ),
			'title' => get_theme_mod( "chang_proof_{$i}_title", $proof_defs[ $i ][1] ),
			'desc'  => get_theme_mod( "chang_proof_{$i}_desc", $proof_defs[ $i ][2] ),
		);
	}

	$tl_defs  = array(
		1 => array( '۱۳۸۵', 'تأسیس شعبه مرکزی چنگ در خرمشهر', 'آغاز فعالیت رسمی با اخذ مجوز وزارت فرهنگ و ارشاد اسلامی و راه‌اندازی دپارتمان‌های سازهای ایرانی و کلاسیک.' ),
		2 => array( '۱۳۹۱', 'بنیان‌گذاری دپارتمان تخصصی موسیقی کودک (اُرف)', 'تجهیز نخستین کارگاه استاندارد موسیقی کودک در منطقه با سازهای کامل اُرف و متدهای روز تربیت شنوایی.' ),
		3 => array( '۱۳۹۶', 'افتتاح شعبه دوم در قلب آبادان', 'گسترش خانواده چنگ با راه‌اندازی شعبه آبادان و جذب کادر اساتید اختصاصی برای رفاه هنرجویان آبادانی.' ),
		4 => array( '۱۴۰۳', 'برگزاری چهل‌وپنجمین رسیتال فصلی و نوسازی دیجیتال', 'ارتقای تجهیزات آکوستیک هر دو شعبه و راه‌اندازی سامانه هوشمند تعیین سطح، استعلام شهریه و پرتال هنرجویان.' ),
	);
	$timeline = array();
	for ( $i = 1; $i <= 4; $i++ ) {
		$timeline[] = array(
			'id'    => "tl-{$i}",
			'year'  => get_theme_mod( "chang_tl_{$i}_year", $tl_defs[ $i ][0] ),
			'title' => get_theme_mod( "chang_tl_{$i}_title", $tl_defs[ $i ][1] ),
			'desc'  => get_theme_mod( "chang_tl_{$i}_desc", $tl_defs[ $i ][2] ),
		);
	}

	$pil_defs = array(
		1 => array( '۰۱', 'سیلابس آموزشی مکتوب و کارنامه ترمی', 'مسیر شفاف از جلسه اول تا اجرای صحنه', 'هر هنرجو در هر دو شعبه خرمشهر و آبادان دارای دفترچه سیلابس مشخص، اهداف ۱۰ جلسه‌ای و ارزیابی پایان ترم توسط شورای هنری است.' ),
		2 => array( '۰۲', 'کادر اساتید مجزا و تخصصی در هر شعبه', 'گزینش علمی و اخلاقی مدرسان', 'تمامی اساتید شعب خرمشهر و آبادان دارای تحصیلات دانشگاهی موسیقی یا سابقه برجسته صحنه‌ای هستند.' ),
		3 => array( '۰۳', 'رسیتال‌های فصلی و تقویت اعتمادبه‌نفس', 'موسیقی برای شنیده شدن روی صحنه است', 'هنرجویان چنگ در پایان هر فصل، در رسیتال‌های رسمی آموزشگاه روی سن می‌روند.' ),
	);
	$pillars = array();
	for ( $i = 1; $i <= 3; $i++ ) {
		$pillars[] = array(
			'id'          => "pil-{$i}",
			'num'         => get_theme_mod( "chang_pil_{$i}_num", $pil_defs[ $i ][0] ),
			'title'       => get_theme_mod( "chang_pil_{$i}_title", $pil_defs[ $i ][1] ),
			'subtitle'    => get_theme_mod( "chang_pil_{$i}_subtitle", $pil_defs[ $i ][2] ),
			'description' => get_theme_mod( "chang_pil_{$i}_desc", $pil_defs[ $i ][3] ),
		);
	}

	$stat_defs  = array(
		1 => array( 19, ' سال', 'سابقه فعالیت رسمی', 'از سال ۱۳۸۵ تا امروز در کنار هنرمندان جنوب' ),
		2 => array( 1250, '+', 'هنرجوی آموزش‌دیده', 'در دو شعبه فعال خرمشهر و آبادان' ),
		3 => array( 26, '+', 'استاد و مدرس تخصصی', 'کادر مجزا در دپارتمان‌های ایرانی، کلاسیک و کودک' ),
		4 => array( 48, '+', 'رسیتال و کنسرت برگزارشده', 'اجراهای صحنه‌ای فصلی و سالانه هنرجویان' ),
	);
	$stat_items = array();
	for ( $i = 1; $i <= 4; $i++ ) {
		$stat_items[] = array(
			'id'      => "st-{$i}",
			'target'  => (int) get_theme_mod( "chang_stat_{$i}_target", $stat_defs[ $i ][0] ),
			'suffix'  => get_theme_mod( "chang_stat_{$i}_suffix", $stat_defs[ $i ][1] ),
			'label'   => get_theme_mod( "chang_stat_{$i}_label", $stat_defs[ $i ][2] ),
			'subtext' => get_theme_mod( "chang_stat_{$i}_sub", $stat_defs[ $i ][3] ),
		);
	}

	return array(
		'siteName'     => get_theme_mod( 'chang_site_name', 'آموزشگاه موسیقی چنگ' ),
		'slogan'       => get_theme_mod( 'chang_slogan', 'با مجوز رسمی درجه یک وزارت فرهنگ و ارشاد اسلامی' ),
		'phone'        => $phone,
		'phoneDisplay' => get_theme_mod( 'chang_phone_display', '۰۹۳۵-۹۳۵-۲۷۳۸' ),
		'workingHours' => get_theme_mod( 'chang_working_hours', 'شنبه تا پنج‌شنبه: ۹:۰۰ تا ۱۳:۰۰ و ۱۶:۰۰ تا ۲۱:۰۰' ),
		'pricing'      => array(
			'placementDeposit' => (int) get_theme_mod( 'chang_placement_deposit', 150000 ),
			'regularTuition'   => (int) get_theme_mod( 'chang_regular_tuition', 2450000 ),
		),
		'branches'     => array(
			'khorramshahr' => array(
				'name'        => get_theme_mod( 'chang_kh_name', 'شعبه خرمشهر' ),
				'isMain'      => true,
				'address'     => get_theme_mod( 'chang_kh_address', 'میدان فرمانداری - مجتمع فرهنگی هنری خلیج فارس' ),
				'city'        => get_theme_mod( 'chang_kh_city', 'خرمشهر' ),
				'province'    => get_theme_mod( 'chang_kh_province', 'خوزستان' ),
				'phone'       => get_theme_mod( 'chang_kh_phone', $phone ),
				'managerName' => get_theme_mod( 'chang_kh_manager', '' ),
				'instagram'   => 'https://www.instagram.com/' . ltrim( $kh_insta_id, '@' ),
				'instagramId' => ltrim( $kh_insta_id, '@' ),
			),
			'abadan'       => array(
				'name'        => get_theme_mod( 'chang_ab_name', 'شعبه آبادان' ),
				'isMain'      => false,
				'address'     => get_theme_mod( 'chang_ab_address', 'سه‌راه شاملو، نبش زمین چمن' ),
				'city'        => get_theme_mod( 'chang_ab_city', 'آبادان' ),
				'province'    => get_theme_mod( 'chang_ab_province', 'خوزستان' ),
				'phone'       => get_theme_mod( 'chang_ab_phone', $phone ),
				'managerName' => get_theme_mod( 'chang_ab_manager', '' ),
				'instagram'   => 'https://www.instagram.com/' . ltrim( $ab_insta_id, '@' ),
				'instagramId' => ltrim( $ab_insta_id, '@' ),
			),
		),
		'socialLinks'  => array(
			'instagramKhorramshahr' => 'https://www.instagram.com/' . ltrim( $kh_insta_id, '@' ),
			'instagramAbadan'       => 'https://www.instagram.com/' . ltrim( $ab_insta_id, '@' ),
			'eitaa'                 => get_theme_mod( 'chang_eitaa_url', 'https://eitaa.com/Changabadan' ),
			'eitaaId'               => get_theme_mod( 'chang_eitaa_id', '@Changabadan' ),
			'whatsapp'              => 'https://wa.me/' . preg_replace( '/^0/', '98', $phone ),
		),
		'proofStats'   => $proof_stats,
		'courses'      => chang_get_courses_from_wp(),
		'teachers'     => chang_get_teachers_from_wp(),
		'heroCMS'      => array(
			'topBadge'          => get_theme_mod( 'chang_hero_top_badge', 'تأسیس ۱۳۸۵ • خرمشهر و آبادان • با مجوز رسمی درجه یک وزارت فرهنگ و ارشاد اسلامی' ),
			'mainTitle'         => get_theme_mod( 'chang_hero_main_title', 'آموزشگاه موسیقی چنگ' ),
			'subTitle'          => get_theme_mod( 'chang_hero_subtitle', 'نوزده سال اصالت در آموزش آکادمیک موسیقی در دو شعبه خرمشهر و آبادان' ),
			'primaryCtaText'    => get_theme_mod( 'chang_hero_primary_cta', 'رزرو جلسه مشاوره و تعیین سطح' ),
			'secondaryCtaText'  => get_theme_mod( 'chang_hero_secondary_cta', 'مشاهده سازها به تفکیک شعبه' ),
			'portalSectionLabel'=> get_theme_mod( 'chang_hero_portal_label', 'پورتال دسترسی سریع به بخش‌های آکادمی' ),
			'portalCards'       => $portal_cards,
		),
		'coursesCMS'   => array(
			'eyebrow'              => get_theme_mod( 'chang_courses_eyebrow', 'دپارتمان‌های تخصصی آموزشگاه موسیقی چنگ' ),
			'titleLine1'           => get_theme_mod( 'chang_courses_title_1', 'سازها و دوره‌های' ),
			'titleAccent'          => get_theme_mod( 'chang_courses_title_2', 'آموزشی به تفکیک شعبه' ),
			'description'          => get_theme_mod( 'chang_courses_desc', 'با توجه به تفاوت برنامه کلاسی و کادر اساتید در دو شعبه، لطفاً ابتدا شعبه مورد نظر خود (خرمشهر یا آبادان) را انتخاب نمایید.' ),
			'khorramshahrTabLabel' => get_theme_mod( 'chang_courses_kh_tab', 'شعبه خرمشهر (مرکزی)' ),
			'abadanTabLabel'       => get_theme_mod( 'chang_courses_ab_tab', 'شعبه آبادان (امیری)' ),
			'khorramshahrBio'      => get_theme_mod( 'chang_courses_kh_bio', 'شعبه مرکزی خرمشهر مجهز به پلاتوی گروه‌نوازی، دپارتمان جامع سازهای ایرانی، پیانو، ویولن و موسیقی کودک (اُرف) است.' ),
			'abadanBio'            => get_theme_mod( 'chang_courses_ab_bio', 'شعبه آبادان قطب تخصصی گیتار (کلاسیک، فلامنکو و پاپ)، پیانو، ویولن، سازهای کوبه‌ای، عود و موسیقی کودک است.' ),
		),
		'teachersCMS'  => array(
			'eyebrow'              => get_theme_mod( 'chang_teachers_eyebrow', 'هیئت علمی و شورای آموزشی چنگ' ),
			'titleLine1'           => get_theme_mod( 'chang_teachers_title_1', 'اساتید برجسته به' ),
			'titleAccent'          => get_theme_mod( 'chang_teachers_title_2', 'تفکیک شعبه خرمشهر و آبادان' ),
			'description'          => get_theme_mod( 'chang_teachers_desc', 'اساتید آموزشگاه موسیقی چنگ در دو شعبه خرمشهر و آبادان از میان فارغ‌التحصیلان دانشگاه‌های هنر و نوازندگان صاحب‌سبک صحنه برگزیده شده‌اند.' ),
			'khorramshahrTabLabel' => get_theme_mod( 'chang_teachers_kh_tab', 'اساتید شعبه خرمشهر' ),
			'abadanTabLabel'       => get_theme_mod( 'chang_teachers_ab_tab', 'اساتید شعبه آبادان' ),
			'khorramshahrNote'     => get_theme_mod( 'chang_teachers_kh_note', 'اساتید مستقر در شعبه مرکزی خرمشهر — امکان رزرو جلسه تعیین سطح حضوری در روزهای اعلام‌شده.' ),
			'abadanNote'           => get_theme_mod( 'chang_teachers_ab_note', 'اساتید مستقر در شعبه آبادان — امکان رزرو جلسه تعیین سطح حضوری در روزهای اعلام‌شده.' ),
			'ctaBannerTitle'       => get_theme_mod( 'chang_teachers_cta_title', 'تعیین سطح و مشاوره انتخاب استاد در شعبه دلخواه شما' ),
			'ctaBannerDesc'        => get_theme_mod( 'chang_teachers_cta_desc', 'پیش از ثبت‌نام قطعی، یک جلسه معارفه و ارزیابی با استاد مربوطه در شعبه خرمشهر یا آبادان برای شما هماهنگ می‌شود.' ),
		),
		'storyCMS'     => array(
			'eyebrow'           => get_theme_mod( 'chang_story_eyebrow', 'روایت نوزده سال اصالت (۱۳۸۵ – ۱۴۰۴)' ),
			'titleLine1'        => get_theme_mod( 'chang_story_title_1', 'میراث شنیداری' ),
			'titleAccent'       => get_theme_mod( 'chang_story_title_2', 'خرمشهر و آبادان' ),
			'leadParagraph'     => get_theme_mod( 'chang_story_lead', 'آموزشگاه موسیقی چنگ در سال ۱۳۸۵ در خرمشهر بنیان نهاده شد.' ),
			'secondParagraph'   => get_theme_mod( 'chang_story_second', 'با استقبال گسترده خانواده‌ها، شعبه تخصصی آبادان نیز راه‌اندازی گردید.' ),
			'mainImage'         => chang_resolve_asset_url( get_theme_mod( 'chang_story_main_image', '' ) ?: 'images/story-archive-hall.webp' ),
			'imageCaptionTitle' => get_theme_mod( 'chang_story_caption_title', 'بازسازی تصویری پلاتوی مرکزی، پیانو دیواری و سازهای ایرانی' ),
			'imageCaptionSub'   => get_theme_mod( 'chang_story_caption_sub', 'نشست تمرین همنوازی استاد و هنرجویان در تالار آکوستیک آموزشگاه موسیقی چنگ' ),
			'plate2Image'       => chang_resolve_asset_url( get_theme_mod( 'chang_story_plate2_image', '' ) ?: 'images/story-archive-manuscript.webp' ),
			'plate2Caption'     => get_theme_mod( 'chang_story_plate2_caption', 'دست‌نویس نت، مترونوم برنجی و مضراب چوبی' ),
			'plate3Image'       => chang_resolve_asset_url( get_theme_mod( 'chang_story_plate3_image', '' ) ?: 'images/story-archive-ensemble.webp' ),
			'pullQuote'         => get_theme_mod( 'chang_story_pull_quote', 'موسیقی در چنگ تنها نواختن نت نیست؛ تربیت گوش، صبر و حافظه فرهنگی یک نسل است.' ),
			'pullQuoteAuthor'   => get_theme_mod( 'chang_story_pull_quote_author', 'منش آموزشی آکادمی چنگ از نخستین روز تأسیس' ),
			'eraStart'          => get_theme_mod( 'chang_story_era_start', '۱۳۸۵' ),
			'eraEnd'            => get_theme_mod( 'chang_story_era_end', '۱۴۰۴' ),
			'eraCaption'        => get_theme_mod( 'chang_story_era_caption', 'گاه‌شمار رسمی آموزش موسیقی · خرمشهر و آبادان' ),
			'commitmentTitle'   => get_theme_mod( 'chang_story_commitment_title', 'تعهد مستمر به اصالت آموزش' ),
			'timelineEyebrow'   => get_theme_mod( 'chang_story_tl_eyebrow', 'خط زمانی و نقاط عطف' ),
			'timelineTitle'     => get_theme_mod( 'chang_story_tl_title', 'مسیر تکامل آکادمی چنگ' ),
			'timelineSubtitle'  => get_theme_mod( 'chang_story_tl_subtitle', 'از نخستین کلاس‌های خرمشهر تا شکل‌گیری دو شعبه تخصصی در خرمشهر و آبادان' ),
			'timeline'          => $timeline,
		),
		'manifestoCMS' => array(
			'eyebrow'        => get_theme_mod( 'chang_manifesto_eyebrow', 'منشور آموزشی و فلسفه پداگوژی' ),
			'titleLine1'     => get_theme_mod( 'chang_manifesto_title_1', 'چرا چنگ انتخاب اول' ),
			'titleAccent'    => get_theme_mod( 'chang_manifesto_title_2', 'خانواده‌ها و هنرمندان است؟' ),
			'leadQuote'      => get_theme_mod( 'chang_manifesto_quote', 'ما معتقدیم یادگیری موسیقی زمانی به ثمر می‌نشیند که سه ضلع «استاد صاحب‌سبک»، «سیلابس مدون ترمی» و «تجربه واقعی اجرای روی صحنه» در کنار هم قرار گیرند.' ),
			'image'          => chang_resolve_asset_url( get_theme_mod( 'chang_manifesto_image', '' ) ?: 'images/event-piano-strings.webp' ),
			'imageBadgeYear' => get_theme_mod( 'chang_manifesto_badge_year', 'EST. 2006 • CHANG ACADEMY' ),
			'imageCaption'   => get_theme_mod( 'chang_manifesto_image_caption', 'آموزش تک‌به‌تک (خصوصی) همراه با کارگاه‌های مستمر گروه‌نوازی' ),
			'pillars'        => $pillars,
		),
		'statsCMS'     => array(
			'eyebrow'       => get_theme_mod( 'chang_stats_eyebrow', 'کارنامه رسمی در یک نگاه' ),
			'title'         => get_theme_mod( 'chang_stats_title', 'آمار و شاخص‌های آکادمی موسیقی چنگ' ),
			'subtitle'      => get_theme_mod( 'chang_stats_subtitle', 'اعدادی که حاصل ۱۹ سال اعتماد مستمر خانواده‌های خرمشهر و آبادان به کیفیت آموزشی چنگ است.' ),
			'itemNote'      => get_theme_mod( 'chang_stats_item_note', 'ثبت‌شده در کارنامه آموزشی چنگ' ),
			'colophonRight' => get_theme_mod( 'chang_stats_colophon_right', 'گزارش عملکرد مستند شعب خرمشهر و آبادان · بازبینی سالانه تا ۱۴۰۴' ),
			'colophonLeft'  => get_theme_mod( 'chang_stats_colophon_left', 'مجوز رسمی وزارت فرهنگ و ارشاد اسلامی' ),
			'items'         => $stat_items,
		),
		'eventsCMS'    => ( function () {
			$gallery_items = chang_get_gallery_from_wp();
			$featured_post = null;
			foreach ( $gallery_items as $item ) {
				if ( ! empty( $item['isFeatured'] ) ) {
					$featured_post = $item;
					break;
				}
			}
			$poster_mod = get_theme_mod( 'chang_ev_video_poster', '' );
			$feat_img   = $featured_post ? $featured_post['image'] : ( get_theme_mod( 'chang_ev_featured_img', '' ) ?: 'IMG_0549_1600.webp' );
			return array(
				'eyebrow'             => get_theme_mod( 'chang_ev_eyebrow', 'تقویم اجراها و آرشیو تصویری' ),
				'titleLine1'          => get_theme_mod( 'chang_ev_title_1', 'کنسرت‌ها، رسیتال‌ها و' ),
				'titleAccent'         => get_theme_mod( 'chang_ev_title_2', 'گالری صحنه چنگ' ),
				'description'         => get_theme_mod( 'chang_ev_desc', 'در آموزشگاه موسیقی چنگ، کلاس درس تنها نیمی از مسیر است؛ نیمه دیگر، درخشش هنرجویان بر روی صحنه‌ی کنسرت‌های فصلی خرمشهر و آبادان است.' ),
				'featuredBadge1'      => $featured_post ? ( $featured_post['category'] ?: 'رویداد ویژه' ) : get_theme_mod( 'chang_ev_featured_badge_1', 'رویداد پیش‌رو • هر دو شعبه' ),
				'featuredBadge2'      => $featured_post && ! empty( $featured_post['photos'] ) ? count( $featured_post['photos'] ) . ' تصویر در آلبوم' : get_theme_mod( 'chang_ev_featured_badge_2', 'ظرفیت محدود سالن' ),
				'featuredTitle'       => $featured_post ? $featured_post['title'] : get_theme_mod( 'chang_ev_featured_title', 'رسیتال بزرگ فصلی هنرجویان شعبه خرمشهر و آبادان' ),
				'featuredDescription' => $featured_post && ! empty( $featured_post['description'] ) ? $featured_post['description'] : get_theme_mod( 'chang_ev_featured_desc', 'شبی به‌یادماندنی با اجرای تکنوازی و گروه‌نوازی منتخبی از هنرجویان پیانو، ویولن، گیتار، تار، سنتور و ارکستر کودکان اُرف.' ),
				'featuredDate'        => $featured_post ? $featured_post['date'] : get_theme_mod( 'chang_ev_featured_date', 'پنج‌شنبه ۲۵ اسفند ۱۴۰۳ | ساعت ۱۸:۳۰' ),
				'featuredLocation'    => $featured_post ? $featured_post['location'] : get_theme_mod( 'chang_ev_featured_loc', 'سالن اصلی آمفی‌تئاتر خرمشهر' ),
				'featuredImage'       => chang_resolve_asset_url( $feat_img ),
				'videoBadge'          => get_theme_mod( 'chang_ev_video_badge', 'ویدیوی رسمی اجراهای صحنه‌ای' ),
				'videoTitle'          => get_theme_mod( 'chang_ev_video_title', 'طنین چنگ؛ گزیده‌ای از رسیتال سالانه ارکستر و تکنوازان' ),
				'videoSubtitle'       => get_theme_mod( 'chang_ev_video_sub', 'کیفیت صدابرداری زنده از اجرای هنرجویان دوره‌های متوسطه و عالی بر روی صحنه' ),
				'videoDuration'       => get_theme_mod( 'chang_ev_video_duration', '۰۴:۱۸ دقیقه' ),
				'videoEmbedUrl'       => get_theme_mod( 'chang_ev_video_url', '' ),
				'videoPosterImage'    => chang_resolve_asset_url( $poster_mod ?: 'IMG_0549_1100.webp' ),
				'galleryEyebrow'      => get_theme_mod( 'chang_ev_gallery_eyebrow', 'قاب‌های ماندگار از دو شعبه' ),
				'galleryTitle'        => get_theme_mod( 'chang_ev_gallery_title', 'آلبوم تصویری اجراها و کارگاه‌ها' ),
				'gallerySubtitle'     => get_theme_mod( 'chang_ev_gallery_subtitle', 'عکس‌های هر کنسرت را مستقیم ورق بزنید یا برای نمای کامل روی آن بزنید.' ),
				'galleryItems'        => $gallery_items,
			);
		} )(),
		'contactCMS'   => array(
			'eyebrow'          => get_theme_mod( 'chang_contact_eyebrow', 'پذیرش هنرجو در دو شعبه خرمشهر و آبادان' ),
			'titleLine1'       => get_theme_mod( 'chang_contact_title_1', 'رزرو جلسه مشاوره،' ),
			'titleAccent'      => get_theme_mod( 'chang_contact_title_2', 'تعیین سطح و ارتباط با شعب' ),
			'description'      => get_theme_mod( 'chang_contact_desc', 'فرم زیر را در کمتر از یک دقیقه تکمیل کنید تا کارشناسان آموزشگاه چنگ با شما تماس بگیرند.' ),
			'workingHoursText' => get_theme_mod( 'chang_working_hours', 'شنبه تا پنج‌شنبه: ۹:۰۰ تا ۱۳:۰۰ و ۱۶:۰۰ تا ۲۱:۰۰' ),
			'formStep1Title'   => get_theme_mod( 'chang_contact_step_1', 'گام اول: انتخاب ساز، شعبه و رده سنی هنرجو' ),
			'formStep2Title'   => get_theme_mod( 'chang_contact_step_2', 'گام دوم: ثبت نام و شماره تماس جهت هماهنگی تایم حضوری' ),
		),
		'paymentCMS'   => array(
			'eyebrow'       => get_theme_mod( 'chang_gw_eyebrow', 'پرداخت آنلاین رسمی · دو شعبه آبادان و خرمشهر' ),
			'titleLine1'    => get_theme_mod( 'chang_gw_title_1', 'پرداخت آنلاین' ),
			'titleAccent'   => get_theme_mod( 'chang_gw_title_2', 'شهریه و رزرو' ),
			'description'   => get_theme_mod( 'chang_gw_desc', 'ابتدا شعبه خود را انتخاب کنید، سپس می‌توانید شهریه ترم دوره‌های همان شعبه یا بیعانه رزرو جلسه تعیین سطح را به‌صورت آنلاین پرداخت نمایید.' ),
			'placementDesc' => get_theme_mod( 'chang_gw_placement_desc', 'مبلغ بیعانه تعیین سطح پس از ثبت‌نام قطعی به‌طور کامل از شهریه ترم اول شما کسر می‌شود. ساز یا دوره مدنظرتان را انتخاب کنید و مبلغ را آنلاین پرداخت کنید.' ),
		),
		'footerCMS'    => array(
			'slogan'               => get_theme_mod( 'chang_footer_slogan', 'نوزده سال اصالت، تخصص و عشق به موسیقی در خرمشهر و آبادان' ),
			'aboutText'            => get_theme_mod( 'chang_footer_about', 'آموزشگاه موسیقی چنگ با مجوز رسمی وزارت فرهنگ و ارشاد اسلامی، از سال ۱۳۸۵ با دو شعبه تخصصی در خرمشهر و آبادان فعالیت می‌کند.' ),
			'copyrightText'        => get_theme_mod( 'chang_footer_copyright', 'تمامی حقوق مادی و معنوی این وب‌سایت متعلق به آموزشگاه موسیقی چنگ (خرمشهر و آبادان) می‌باشد.' ),
			'licenseBadgeTitle'    => get_theme_mod( 'chang_footer_license_title', 'دارای مجوز رسمی درجه یک آموزشگاه‌های آزاد هنری' ),
			'licenseBadgeSubtitle' => get_theme_mod( 'chang_footer_license_sub', 'تأسیس ۱۳۸۵ • تحت نظارت وزارت فرهنگ و ارشاد اسلامی استان خوزستان' ),
			'locationSummary'      => get_theme_mod( 'chang_footer_location_summary', 'خرمشهر و آبادان، خوزستان' ),
		),
	);
}

/**
 * Enqueue Theme Styles, Compiled Vite Assets & Inject window.CHANG_WP_DATA
 */
function chang_enqueue_assets() {
	wp_enqueue_style( 'chang-theme-style', get_stylesheet_uri(), array(), CHANG_THEME_VERSION );

	// Inject complete WordPress bridge globals into <head>
	$payload_json   = wp_json_encode( chang_get_full_site_payload(), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES );
	$rest_config    = esc_url_raw( rest_url( 'chang/v1/config' ) );
	$rest_leads     = esc_url_raw( rest_url( 'chang/v1/leads' ) );
	$rest_branches  = esc_url_raw( rest_url( 'chang/v1/branches' ) );
	$rest_courses   = esc_url_raw( rest_url( 'chang/v1/courses' ) );
	$rest_teachers  = esc_url_raw( rest_url( 'chang/v1/teachers' ) );
	$rest_gallery   = esc_url_raw( rest_url( 'chang/v1/gallery' ) );
	$theme_uri      = esc_url_raw( CHANG_THEME_URI );
	$assets_uri     = esc_url_raw( CHANG_THEME_URI . '/assets' );
	$admin_url      = esc_url_raw( admin_url() );
	$customize_url  = esc_url_raw( admin_url( 'customize.php' ) );
	$is_wp_admin    = current_user_can( 'manage_options' ) ? 'true' : 'false';
	$wp_nonce       = wp_create_nonce( 'wp_rest' );

	wp_register_script( 'chang-wp-bridge', '', array(), CHANG_THEME_VERSION, false );
	wp_enqueue_script( 'chang-wp-bridge' );
	wp_add_inline_script(
		'chang-wp-bridge',
		"window.CHANG_WP_ENABLED = true;\n" .
		"window.CHANG_WP_DATA = {$payload_json};\n" .
		"window.CHANG_WP_THEME_URI = '{$theme_uri}';\n" .
		"window.CHANG_WP_ASSETS_URI = '{$assets_uri}';\n" .
		"window.CHANG_WP_REST_URL = '{$rest_config}';\n" .
		"window.CHANG_WP_LEADS_URL = '{$rest_leads}';\n" .
		"window.CHANG_WP_BRANCHES_URL = '{$rest_branches}';\n" .
		"window.CHANG_WP_COURSES_URL = '{$rest_courses}';\n" .
		"window.CHANG_WP_TEACHERS_URL = '{$rest_teachers}';\n" .
		"window.CHANG_WP_GALLERY_URL = '{$rest_gallery}';\n" .
		"window.CHANG_WP_ADMIN_URL = '{$admin_url}';\n" .
		"window.CHANG_WP_CUSTOMIZE_URL = '{$customize_url}';\n" .
		"window.CHANG_WP_IS_ADMIN = {$is_wp_admin};\n" .
		"window.CHANG_WP_NONCE = '{$wp_nonce}';"
	);

	// Auto-discover built CSS and JS files inside theme /assets/ directory
	$assets_dir = CHANG_THEME_DIR . '/assets';
	$assets_uri = CHANG_THEME_URI . '/assets';

	if ( is_dir( $assets_dir ) ) {
		$css_files = glob( $assets_dir . '/*.css' );
		if ( ! empty( $css_files ) ) {
			foreach ( $css_files as $idx => $css_file ) {
				wp_enqueue_style(
					'chang-app-css-' . $idx,
					$assets_uri . '/' . basename( $css_file ),
					array(),
					CHANG_THEME_VERSION
				);
			}
		}

		$js_files = glob( $assets_dir . '/index-*.js' );
		if ( empty( $js_files ) ) {
			$js_files = glob( $assets_dir . '/*.js' );
		}
		if ( ! empty( $js_files ) ) {
			$main_js = basename( $js_files[0] );
			wp_enqueue_script(
				'chang-app-main',
				$assets_uri . '/' . $main_js,
				array( 'chang-wp-bridge' ),
				CHANG_THEME_VERSION,
				true
			);
		}
	}
}
add_action( 'wp_enqueue_scripts', 'chang_enqueue_assets' );

/**
 * Add module type to main Vite bundle script tag
 */
function chang_script_type_module( $tag, $handle, $src ) {
	if ( 'chang-app-main' === $handle ) {
		return '<script type="module" src="' . esc_url( $src ) . '"></script>';
	}
	return $tag;
}
add_filter( 'script_loader_tag', 'chang_script_type_module', 10, 3 );
