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

	// 3. Gallery Items CPT (گالری تصاویر کنسرت‌ها و اجراها)
	register_post_type(
		'chang_gallery',
		array(
			'labels'       => array(
				'name'          => 'گالری کنسرت‌ها و صحنه',
				'singular_name' => 'تصویر گالری',
				'add_new'       => 'افزودن عکس اجرا',
				'add_new_item'  => 'افزودن تصویر جدید به گالری اجراها',
				'edit_item'     => 'ویرایش تصویر گالری',
				'menu_name'     => 'گالری کنسرت‌ها',
			),
			'public'       => true,
			'has_archive'  => false,
			'menu_icon'    => 'dashicons-format-gallery',
			'menu_position'=> 7,
			'supports'     => array( 'title', 'thumbnail', 'page-attributes' ),
			'show_in_rest' => true,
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
			$thumb_url = get_post_meta( $p->ID, '_chang_course_image_fallback', true ) ?: '/images/course-piano.jpg';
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
			$thumb_url = get_post_meta( $p->ID, '_chang_teacher_image_fallback', true ) ?: 'images/teacher-siavash.webp';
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
 * Query Gallery Items from WordPress Database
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
				'id'       => 'gal-1',
				'title'    => 'رسیتال پیانو و زهی — سالن اصلی خرمشهر',
				'category' => 'موسیقی کلاسیک',
				'date'     => 'پاییز ۱۴۰۳',
				'location' => 'شعبه خرمشهر',
				'image'    => 'images/event-piano-strings.webp',
			),
			array(
				'id'       => 'gal-2',
				'title'    => 'همنوازی تار، سنتور و کمانچه',
				'category' => 'موسیقی دستگاهی ایران',
				'date'     => 'تابستان ۱۴۰۳',
				'location' => 'شعبه خرمشهر',
				'image'    => 'images/event-persian-ensemble.webp',
			),
			array(
				'id'       => 'gal-3',
				'title'    => 'جشنواره پایان ترم ارکستر کودکان اُرف',
				'category' => 'دپارتمان کودک',
				'date'     => 'بهار ۱۴۰۳',
				'location' => 'شعبه آبادان و خرمشهر',
				'image'    => 'images/event-kids-orff.webp',
			),
			array(
				'id'       => 'gal-4',
				'title'    => 'کنسرت کوارتت گیتار فلامنکو و کلاسیک',
				'category' => 'دپارتمان گیتار',
				'date'     => 'زمستان ۱۴۰۲',
				'location' => 'شعبه آبادان',
				'image'    => 'images/event-guitar-quartet.webp',
			),
		);
	}

	$items = array();
	foreach ( $posts as $p ) {
		$thumb_url = get_the_post_thumbnail_url( $p->ID, 'large' ) ?: 'images/event-piano-strings.webp';
		$items[]   = array(
			'id'       => 'wp-gal-' . $p->ID,
			'title'    => $p->post_title,
			'category' => get_post_meta( $p->ID, '_chang_gallery_category', true ) ?: 'رسیتال فصلی',
			'date'     => get_post_meta( $p->ID, '_chang_gallery_date', true ) ?: '۱۴۰۳',
			'location' => get_post_meta( $p->ID, '_chang_gallery_location', true ) ?: 'شعبه خرمشهر',
			'image'    => $thumb_url,
		);
	}
	return $items;
}

/**
 * Build Complete Site Configuration Payload from WordPress Database & Customizer
 */
function chang_get_full_site_payload() {
	$kh_insta_id = get_theme_mod( 'chang_kh_instagram_id', 'chang.music.kh' );
	$ab_insta_id = get_theme_mod( 'chang_ab_instagram_id', 'chang.music.abadan' );
	$phone       = get_theme_mod( 'chang_phone', '09359352738' );

	$portal_nums  = array( 1 => '۰۱', 2 => '۰۲', 3 => '۰۳', 4 => '۰۴', 5 => '۰۵', 6 => '۰۶', 7 => '۰۷' );
	$portal_ids   = array( 1 => 'courses', 2 => 'teachers', 3 => 'gateway', 4 => 'story', 5 => 'stats', 6 => 'events', 7 => 'contact' );
	$portal_defs  = array(
		1 => array( 'سازها و دوره‌های آموزشی', 'برنامه کلاسی مجزای شعبه خرمشهر و شعبه آبادان + استعلام شهریه', '۱۲ دپارتمان فعال در دو شعبه' ),
		2 => array( 'اساتید و هیئت علمی', 'معرفی اساتید شعبه خرمشهر و شعبه آبادان، روزهای حضور و سوابق صحنه‌ای', '۲۵+ استاد برجسته دانشگاهی' ),
		3 => array( 'پرداخت آنلاین شهریه', 'پرداخت شهریه ترم و واریز بیعانه تعیین سطح به تفکیک شعبه', 'پرداخت امن شاپرک' ),
		4 => array( 'پیشینه، منشور و آمار چنگ', 'روایت ۱۹ سال فعالیت مستمر از ۱۳۸۵ تا امروز و استانداردهای آموزشی ما', 'تأسیس ۱۳۸۵ • خرمشهر و آبادان' ),
		5 => array( 'شاخص‌ها و آمار رسمی', 'کارنامه آموزشی و دست‌آوردهای هنرجویان در دو شعبه', 'کارنامه رسمی' ),
		6 => array( 'کنسرت‌ها و گالری اجراها', 'تقویم رسیتال‌های فصلی، ویدیوی صحنه و آرشیو تصویری اجرای هنرجویان', 'بیش از ۴۵ رسیتال رسمی' ),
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
		'workingHours' => get_theme_mod( 'chang_working_hours', 'شنبه تا پنج‌شنبه: ۱۶:۰۰ الی ۲۱:۳۰' ),
		'pricing'      => array(
			'placementDeposit' => (int) get_theme_mod( 'chang_placement_deposit', 150000 ),
			'regularTuition'   => (int) get_theme_mod( 'chang_regular_tuition', 2450000 ),
		),
		'branches'     => array(
			'khorramshahr' => array(
				'name'        => get_theme_mod( 'chang_kh_name', 'شعبه خرمشهر' ),
				'isMain'      => true,
				'address'     => get_theme_mod( 'chang_kh_address', 'میدان فرمانداری، مجتمع خلیج فارس' ),
				'city'        => 'خرمشهر',
				'province'    => 'خوزستان',
				'instagram'   => 'https://www.instagram.com/' . $kh_insta_id,
				'instagramId' => $kh_insta_id,
			),
			'abadan'       => array(
				'name'        => get_theme_mod( 'chang_ab_name', 'شعبه آبادان' ),
				'isMain'      => false,
				'address'     => get_theme_mod( 'chang_ab_address', 'سه‌راه شاملو، نبش زمین چمن' ),
				'city'        => 'آبادان',
				'province'    => 'خوزستان',
				'instagram'   => 'https://www.instagram.com/' . $ab_insta_id,
				'instagramId' => $ab_insta_id,
			),
		),
		'socialLinks'  => array(
			'instagramKhorramshahr' => 'https://www.instagram.com/' . $kh_insta_id,
			'instagramAbadan'       => 'https://www.instagram.com/' . $ab_insta_id,
			'eitaa'                 => get_theme_mod( 'chang_eitaa_url', 'https://eitaa.com/chang_music' ),
			'eitaaId'               => get_theme_mod( 'chang_eitaa_id', 'chang_music' ),
			'whatsapp'              => 'https://wa.me/' . preg_replace( '/^0/', '98', $phone ),
		),
		'courses'      => chang_get_courses_from_wp(),
		'teachers'     => chang_get_teachers_from_wp(),
		'heroCMS'      => array(
			'topBadge'          => get_theme_mod( 'chang_hero_top_badge', 'تأسیس ۱۳۸۵ • خرمشهر و آبادان • با مجوز رسمی درجه یک وزارت فرهنگ و ارشاد اسلامی' ),
			'mainTitle'         => get_theme_mod( 'chang_hero_main_title', 'آموزشگاه موسیقی چنگ' ),
			'subTitle'          => 'نوزده سال اصالت در آموزش آکادمیک موسیقی در دو شعبه خرمشهر و آبادان',
			'primaryCtaText'    => get_theme_mod( 'chang_hero_primary_cta', 'رزرو جلسه مشاوره و تعیین سطح' ),
			'secondaryCtaText'  => get_theme_mod( 'chang_hero_secondary_cta', 'مشاهده سازها به تفکیک شعبه' ),
			'portalSectionLabel'=> 'پورتال دسترسی سریع به بخش‌های آکادمی',
			'portalCards'       => $portal_cards,
		),
		'coursesCMS'   => array(
			'eyebrow'              => get_theme_mod( 'chang_courses_eyebrow', 'دپارتمان‌های تخصصی آموزشگاه موسیقی چنگ' ),
			'titleLine1'           => get_theme_mod( 'chang_courses_title_1', 'سازها و دوره‌های' ),
			'titleAccent'          => get_theme_mod( 'chang_courses_title_2', 'آموزشی به تفکیک شعبه' ),
			'description'          => get_theme_mod( 'chang_courses_desc', 'با توجه به تفاوت برنامه کلاسی و کادر اساتید در دو شعبه، لطفاً ابتدا شعبه مورد نظر خود (خرمشهر یا آبادان) را انتخاب نمایید.' ),
			'khorramshahrTabLabel' => 'شعبه خرمشهر',
			'abadanTabLabel'       => 'شعبه آبادان',
			'khorramshahrBio'      => get_theme_mod( 'chang_courses_kh_bio', 'شعبه مرکزی خرمشهر مجهز به پلاتوی گروه‌نوازی، دپارتمان جامع سازهای ایرانی، پیانو، ویولن و موسیقی کودک (اُرف) است.' ),
			'abadanBio'            => get_theme_mod( 'chang_courses_ab_bio', 'شعبه آبادان قطب تخصصی گیتار (کلاسیک، فلامنکو و پاپ)، پیانو، ویولن، سازهای کوبه‌ای، عود و موسیقی کودک است.' ),
		),
		'teachersCMS'  => array(
			'eyebrow'              => get_theme_mod( 'chang_teachers_eyebrow', 'هیئت علمی و شورای آموزشی چنگ' ),
			'titleLine1'           => get_theme_mod( 'chang_teachers_title_1', 'اساتید برجسته به' ),
			'titleAccent'          => get_theme_mod( 'chang_teachers_title_2', 'تفکیک شعبه خرمشهر و آبادان' ),
			'description'          => get_theme_mod( 'chang_teachers_desc', 'اساتید آموزشگاه موسیقی چنگ در دو شعبه خرمشهر و آبادان از میان فارغ‌التحصیلان دانشگاه‌های هنر و نوازندگان صاحب‌سبک صحنه برگزیده شده‌اند.' ),
			'khorramshahrTabLabel' => 'شعبه خرمشهر',
			'abadanTabLabel'       => 'شعبه آبادان',
			'khorramshahrNote'     => get_theme_mod( 'chang_teachers_kh_note', 'اساتید مستقر در شعبه مرکزی خرمشهر — امکان رزرو جلسه تعیین سطح حضوری در روزهای اعلام‌شده.' ),
			'abadanNote'           => get_theme_mod( 'chang_teachers_ab_note', 'اساتید مستقر در شعبه آبادان — امکان رزرو جلسه تعیین سطح حضوری در روزهای اعلام‌شده.' ),
			'ctaBannerTitle'       => 'تعیین سطح و مشاوره انتخاب استاد',
			'ctaBannerDesc'        => 'هماهنگی جلسه معارفه در شعبه خرمشهر یا آبادان.',
		),
		'storyCMS'     => array(
			'eyebrow'          => get_theme_mod( 'chang_story_eyebrow', 'روایت نوزده سال اصالت (۱۳۸۵ – ۱۴۰۴)' ),
			'titleLine1'       => get_theme_mod( 'chang_story_title_1', 'میراث شنیداری' ),
			'titleAccent'      => get_theme_mod( 'chang_story_title_2', 'خرمشهر و آبادان' ),
			'leadParagraph'    => get_theme_mod( 'chang_story_lead', 'آموزشگاه موسیقی چنگ در سال ۱۳۸۵ در خرمشهر بنیان نهاده شد.' ),
			'secondParagraph'  => get_theme_mod( 'chang_story_second', 'با استقبال گسترده خانواده‌ها، شعبه تخصصی آبادان نیز راه‌اندازی گردید.' ),
			'mainImage'        => get_theme_mod( 'chang_story_main_image', '/images/about-main.jpg' ),
			'imageCaptionTitle'=> 'پلاتوی مرکزی و کلاس‌های آکوستیک آموزشگاه موسیقی چنگ',
			'imageCaptionSub'  => 'فضای تمرین، همنوازی و آماده‌سازی صحنه · شعب خرمشهر و آبادان',
			'timelineEyebrow'  => 'خط زمانی و نقاط عطف',
			'timelineTitle'    => 'تعهد به استاندارد و اخلاق آموزش',
			'timelineSubtitle' => 'در چنگ، هر هنرجو فارغ از سن و پیش‌زمینه، یک برنامه اختصاصی گام‌به‌گام دریافت می‌کند.',
			'timeline'         => $timeline,
		),
		'manifestoCMS' => array(
			'eyebrow'    => 'منشور آموزشی و فلسفه پداگوژی',
			'titleLine1' => 'چرا چنگ انتخاب اول',
			'titleAccent'=> 'خانواده‌ها و هنرمندان است؟',
			'leadQuote'  => get_theme_mod( 'chang_manifesto_quote', 'ما معتقدیم یادگیری موسیقی زمانی به ثمر می‌نشیند که سه ضلع «استاد صاحب‌سبک»، «سیلابس مدون ترمی» و «تجربه واقعی اجرای روی صحنه» در کنار هم قرار گیرند.' ),
			'image'      => 'images/event-piano-strings.webp',
			'imageBadgeYear' => 'EST. 2006',
			'imageCaption'   => 'آموزش تک‌به‌تک همراه با کارگاه‌های گروه‌نوازی',
			'pillars'    => array(),
		),
		'statsCMS'     => array(
			'eyebrow'  => 'کارنامه رسمی در یک نگاه',
			'title'    => 'آمار و شاخص‌های آکادمی موسیقی چنگ',
			'subtitle' => 'اعدادی که حاصل ۱۹ سال اعتماد مستمر خانواده‌های خرمشهر و آبادان به کیفیت آموزشی چنگ است.',
			'items'    => $stat_items,
		),
		'eventsCMS'    => array(
			'eyebrow'             => 'تقویم اجراها و آرشیو تصویری',
			'titleLine1'          => 'کنسرت‌ها، رسیتال‌ها و',
			'titleAccent'         => 'گالری صحنه چنگ',
			'description'         => 'در آموزشگاه موسیقی چنگ، کلاس درس تنها نیمی از مسیر است؛ نیمه دیگر، درخشش هنرجویان بر روی صحنه‌ی کنسرت‌های فصلی خرمشهر و آبادان است.',
			'featuredBadge1'      => 'رویداد پیش‌رو • هر دو شعبه',
			'featuredBadge2'      => 'ظرفیت محدود سالن',
			'featuredTitle'       => get_theme_mod( 'chang_ev_featured_title', 'رسیتال بزرگ فصلی هنرجویان شعبه خرمشهر و آبادان' ),
			'featuredDescription' => get_theme_mod( 'chang_ev_featured_desc', 'شبی به‌یادماندنی با اجرای تکنوازی و گروه‌نوازی منتخبی از هنرجویان پیانو، ویولن، گیتار، تار، سنتور و ارکستر کودکان اُرف.' ),
			'featuredDate'        => get_theme_mod( 'chang_ev_featured_date', 'پنج‌شنبه ۲۵ اسفند ۱۴۰۳ | ساعت ۱۸:۳۰' ),
			'featuredLocation'    => get_theme_mod( 'chang_ev_featured_loc', 'سالن اصلی آمفی‌تئاتر خرمشهر' ),
			'featuredImage'       => get_theme_mod( 'chang_ev_featured_img', '/images/event-concert.jpg' ),
			'videoBadge'          => 'ویدیوی رسمی اجراهای صحنه‌ای',
			'videoTitle'          => get_theme_mod( 'chang_ev_video_title', 'طنین چنگ؛ گزیده‌ای از رسیتال سالانه ارکستر و تکنوازان' ),
			'videoSubtitle'       => get_theme_mod( 'chang_ev_video_sub', 'کیفیت صدابرداری زنده از اجرای هنرجویان دوره‌های متوسطه و عالی بر روی صحنه' ),
			'videoDuration'       => '۰۴:۱۸ دقیقه',
			'videoEmbedUrl'       => '',
			'videoPosterImage'    => 'images/event-piano-strings.webp',
			'galleryEyebrow'      => 'قاب‌های ماندگار از دو شعبه',
			'galleryTitle'        => 'آلبوم تصویری اجراها و کارگاه‌ها',
			'gallerySubtitle'     => 'برای مشاهده تصویر در ابعاد بزرگ‌تر روی عکس کلیک کنید.',
			'galleryItems'        => chang_get_gallery_from_wp(),
		),
		'contactCMS'   => array(
			'eyebrow'          => 'پذیرش هنرجو در دو شعبه خرمشهر و آبادان',
			'titleLine1'       => get_theme_mod( 'chang_contact_title_1', 'رزرو جلسه مشاوره،' ),
			'titleAccent'      => get_theme_mod( 'chang_contact_title_2', 'تعیین سطح و ارتباط با شعب' ),
			'description'      => get_theme_mod( 'chang_contact_desc', 'فرم زیر را در کمتر از یک دقیقه تکمیل کنید تا کارشناسان آموزشگاه چنگ برای هماهنگی روز و ساعت جلسه معارفه حضوری با شما تماس بگیرند.' ),
			'workingHoursText' => get_theme_mod( 'chang_working_hours', 'شنبه تا پنج‌شنبه: ۱۶:۰۰ الی ۲۱:۳۰' ),
			'formStep1Title'   => 'گام اول: انتخاب ساز، شعبه و رده سنی هنرجو',
			'formStep2Title'   => 'گام دوم: ثبت نام و شماره تماس جهت هماهنگی تایم حضوری',
		),
		'footerCMS'    => array(
			'slogan'               => get_theme_mod( 'chang_footer_slogan', 'نوزده سال اصالت، تخصص و عشق به موسیقی در خرمشهر و آبادان' ),
			'aboutText'            => get_theme_mod( 'chang_footer_about', 'آموزشگاه موسیقی چنگ با مجوز رسمی وزارت فرهنگ و ارشاد اسلامی، از سال ۱۳۸۵ با دو شعبه تخصصی در خرمشهر و آبادان، مرجع آموزش آکادمیک سازهای ایرانی، کلاسیک، جهانی و موسیقی کودک (اُرف) است.' ),
			'copyrightText'        => get_theme_mod( 'chang_footer_copyright', 'تمامی حقوق مادی و معنوی این وب‌سایت متعلق به آموزشگاه موسیقی چنگ (خرمشهر و آبادان) می‌باشد.' ),
			'licenseBadgeTitle'    => get_theme_mod( 'chang_footer_license_title', 'دارای مجوز رسمی درجه یک آموزشگاه‌های آزاد هنری' ),
			'licenseBadgeSubtitle' => get_theme_mod( 'chang_footer_license_sub', 'تأسیس ۱۳۸۵ • تحت نظارت وزارت فرهنگ و ارشاد اسلامی استان خوزستان' ),
		),
	);
}

/**
 * Enqueue Theme Styles, Compiled Vite Assets & Inject window.CHANG_WP_DATA
 */
function chang_enqueue_assets() {
	wp_enqueue_style( 'chang-theme-style', get_stylesheet_uri(), array(), CHANG_THEME_VERSION );

	// Inject CHANG_WP_DATA into <head> so React app has zero-latency access to all WordPress data
	$payload_json  = wp_json_encode( chang_get_full_site_payload() );
	$rest_config   = esc_url_raw( rest_url( 'chang/v1/config' ) );
	$rest_leads    = esc_url_raw( rest_url( 'chang/v1/leads' ) );
	$rest_branches = esc_url_raw( rest_url( 'chang/v1/branches' ) );
	$rest_courses  = esc_url_raw( rest_url( 'chang/v1/courses' ) );
	$rest_teachers = esc_url_raw( rest_url( 'chang/v1/teachers' ) );

	wp_register_script( 'chang-wp-bridge', '', array(), CHANG_THEME_VERSION, false );
	wp_enqueue_script( 'chang-wp-bridge' );
	wp_add_inline_script(
		'chang-wp-bridge',
		"window.CHANG_WP_DATA = {$payload_json};\n" .
		"window.CHANG_WP_REST_URL = '{$rest_config}';\n" .
		"window.CHANG_WP_LEADS_URL = '{$rest_leads}';\n" .
		"window.CHANG_WP_BRANCHES_URL = '{$rest_branches}';\n" .
		"window.CHANG_WP_COURSES_URL = '{$rest_courses}';\n" .
		"window.CHANG_WP_TEACHERS_URL = '{$rest_teachers}';"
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
