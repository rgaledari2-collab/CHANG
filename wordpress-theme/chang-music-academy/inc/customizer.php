<?php
/**
 * WordPress Customizer Configuration (نمایش -> سفارشی‌سازی)
 * Allows the employer to edit every single detail, text, image, branch address,
 * timeline milestone, counter, and section header directly in WordPress Customizer.
 *
 * @package ChangMusicAcademy
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function chang_customize_register( $wp_customize ) {

	// Main Panel: تنظیمات جامع قالب آموزشگاه موسیقی چنگ
	$wp_customize->add_panel(
		'chang_theme_options_panel',
		array(
			'title'       => 'تنظیمات جامع آموزشگاه موسیقی چنگ (جزبه‌جز)',
			'description' => 'ویرایش تمامی متون، تصاویر، آدرس شعب خرمشهر و آبادان، هدر موشن، پیشینه، آمار، کنسرت‌ها و فوتر.',
			'priority'    => 10,
		)
	);

	// =========================================================================
	// SECTION 1: تنظیمات عمومی، شماره‌های تماس و تعرفه‌ها
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_general',
		array(
			'title'    => '۱. اطلاعات عمومی، تلفن و تعرفه‌ها',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 10,
		)
	);

	$general_fields = array(
		'chang_site_name'         => array( 'نام رسمی آموزشگاه', 'آموزشگاه موسیقی چنگ' ),
		'chang_slogan'            => array( 'شعار رسمی آموزشگاه', 'با مجوز رسمی درجه یک وزارت فرهنگ و ارشاد اسلامی' ),
		'chang_phone'             => array( 'شماره تماس (انگلیسی برای تماس مستقیم و واتساپ)', '09359352738' ),
		'chang_phone_display'     => array( 'شماره تماس نمایشی (فارسی)', '۰۹۳۵-۹۳۵-۲۷۳۸' ),
		'chang_working_hours'     => array( 'ساعات کاری هر دو شعبه', 'شنبه تا پنج‌شنبه: ۱۶:۰۰ الی ۲۱:۳۰' ),
		'chang_placement_deposit' => array( 'مبلغ بیعانه تعیین سطح (تومان)', '150000' ),
		'chang_regular_tuition'   => array( 'شهریه پایه پیش‌فرض (تومان)', '2450000' ),
	);

	foreach ( $general_fields as $id => $info ) {
		$wp_customize->add_setting(
			$id,
			array(
				'default'           => $info[1],
				'sanitize_callback' => 'sanitize_text_field',
			)
		);
		$wp_customize->add_control(
			$id,
			array(
				'label'   => $info[0],
				'section' => 'chang_sec_general',
				'type'    => 'text',
			)
		);
	}

	// =========================================================================
	// SECTION 2: مشخصات و آدرس شعبه خرمشهر و شعبه آبادان
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_branches',
		array(
			'title'    => '۲. آدرس و اینستاگرام شعبه خرمشهر و آبادان',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 20,
		)
	);

	$branch_fields = array(
		'chang_kh_name'         => array( 'عنوان شعبه خرمشهر', 'شعبه خرمشهر' ),
		'chang_kh_address'      => array( 'آدرس دقیق شعبه خرمشهر', 'میدان فرمانداری، مجتمع خلیج فارس' ),
		'chang_kh_instagram_id' => array( 'آیدی اینستاگرام شعبه خرمشهر (بدون @)', 'chang.music.kh' ),
		'chang_ab_name'         => array( 'عنوان شعبه آبادان', 'شعبه آبادان' ),
		'chang_ab_address'      => array( 'آدرس دقیق شعبه آبادان', 'سه‌راه شاملو، نبش زمین چمن' ),
		'chang_ab_instagram_id' => array( 'آیدی اینستاگرام شعبه آبادان (بدون @)', 'chang.music.abadan' ),
		'chang_eitaa_id'        => array( 'آیدی کانال ایتا', 'chang_music' ),
		'chang_eitaa_url'       => array( 'لینک کامل کانال ایتا', 'https://eitaa.com/chang_music' ),
	);

	foreach ( $branch_fields as $id => $info ) {
		$wp_customize->add_setting(
			$id,
			array(
				'default'           => $info[1],
				'sanitize_callback' => 'sanitize_text_field',
			)
		);
		$wp_customize->add_control(
			$id,
			array(
				'label'   => $info[0],
				'section' => 'chang_sec_branches',
				'type'    => 'text',
			)
		);
	}

	// =========================================================================
	// SECTION 3: هدر موشن و ۶ کارت صفحه اول (Hero)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_hero',
		array(
			'title'    => '۳. هدر موشن و ۶ کارت صفحه اول (Hero)',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 30,
		)
	);

	$hero_fields = array(
		'chang_hero_main_title'    => array( 'تیتر اصلی زیر لوگوی چنگ', 'آموزشگاه موسیقی چنگ' ),
		'chang_hero_top_badge'     => array( 'زیرتیتر (بین دو خط قرمز)', 'تأسیس ۱۳۸۵ • خرمشهر و آبادان • با مجوز رسمی درجه یک وزارت فرهنگ و ارشاد اسلامی' ),
		'chang_hero_secondary_cta' => array( 'متن دکمه اول (قرمز)', 'مشاهده سازها به تفکیک شعبه' ),
		'chang_hero_primary_cta'   => array( 'متن دکمه دوم (سفید)', 'رزرو جلسه مشاوره و تعیین سطح' ),
	);

	foreach ( $hero_fields as $id => $info ) {
		$wp_customize->add_setting(
			$id,
			array(
				'default'           => $info[1],
				'sanitize_callback' => 'sanitize_text_field',
			)
		);
		$wp_customize->add_control(
			$id,
			array(
				'label'   => $info[0],
				'section' => 'chang_sec_hero',
				'type'    => 'text',
			)
		);
	}

	$default_portals = array(
		1 => array( 'سازها و دوره‌های آموزشی', 'برنامه کلاسی مجزای شعبه خرمشهر و شعبه آبادان + استعلام شهریه', '۱۲ دپارتمان فعال در دو شعبه' ),
		2 => array( 'اساتید و هیئت علمی', 'معرفی اساتید شعبه خرمشهر و شعبه آبادان، روزهای حضور و سوابق صحنه‌ای', '۲۵+ استاد برجسته دانشگاهی' ),
		3 => array( 'پیشینه، منشور و آمار چنگ', 'روایت ۱۹ سال فعالیت مستمر از ۱۳۸۵ تا امروز و استانداردهای آموزشی ما', 'تأسیس ۱۳۸۵ • خرمشهر و آبادان' ),
		4 => array( 'شاخص‌ها و آمار رسمی', 'کارنامه آموزشی و دست‌آوردهای هنرجویان در دو شعبه', 'کارنامه رسمی' ),
		5 => array( 'کنسرت‌ها و گالری اجراها', 'تقویم رسیتال‌های فصلی، ویدیوی صحنه و آرشیو تصویری اجرای هنرجویان', 'بیش از ۴۵ رسیتال رسمی' ),
		6 => array( 'ثبت‌نام، تعیین سطح و آدرس شعب', 'رزرو آنلاین جلسه معارفه، آدرس شعب خرمشهر و آبادان و تماس مستقیم', 'پاسخگویی همه‌روزه ۱۶ تا ۲۱' ),
	);

	foreach ( $default_portals as $idx => $p ) {
		$wp_customize->add_setting( "chang_portal_{$idx}_title", array( 'default' => $p[0], 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp_customize->add_control( "chang_portal_{$idx}_title", array( 'label' => "کارت {$idx}: عنوان", 'section' => 'chang_sec_hero', 'type' => 'text' ) );

		$wp_customize->add_setting( "chang_portal_{$idx}_subtitle", array( 'default' => $p[1], 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp_customize->add_control( "chang_portal_{$idx}_subtitle", array( 'label' => "کارت {$idx}: توضیح کوتاه", 'section' => 'chang_sec_hero', 'type' => 'text' ) );

		$wp_customize->add_setting( "chang_portal_{$idx}_meta", array( 'default' => $p[2], 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp_customize->add_control( "chang_portal_{$idx}_meta", array( 'label' => "کارت {$idx}: متای گوشه کارت", 'section' => 'chang_sec_hero', 'type' => 'text' ) );
	}

	// =========================================================================
	// SECTION 4: متون سرصفحه سازها و اساتید (شعبه خرمشهر و آبادان)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_courses_teachers',
		array(
			'title'    => '۴. سرصفحه بخش سازها و اساتید (۲ شعبه)',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 40,
		)
	);

	$ct_fields = array(
		'chang_courses_eyebrow'   => array( 'روتیتر بخش دوره‌ها', 'دپارتمان‌های تخصصی آموزشگاه موسیقی چنگ' ),
		'chang_courses_title_1'   => array( 'تیتر بخش دوره‌ها (بخش اول)', 'سازها و دوره‌های' ),
		'chang_courses_title_2'   => array( 'تیتر بخش دوره‌ها (بخش قرمز)', 'آموزشی به تفکیک شعبه' ),
		'chang_courses_desc'      => array( 'توضیحات بالای بخش دوره‌ها', 'با توجه به تفاوت برنامه کلاسی و کادر اساتید در دو شعبه، لطفاً ابتدا شعبه مورد نظر خود (خرمشهر یا آبادان) را انتخاب نمایید.' ),
		'chang_courses_kh_bio'    => array( 'معرفی دپارتمان‌های شعبه خرمشهر', 'شعبه مرکزی خرمشهر مجهز به پلاتوی گروه‌نوازی، دپارتمان جامع سازهای ایرانی (تار، سه‌تار، سنتور، کمانچه)، پیانو آکوستیک، ویولن و کارگاه تخصصی موسیقی کودک (اُرف) است.' ),
		'chang_courses_ab_bio'    => array( 'معرفی دپارتمان‌های شعبه آبادان', 'شعبه آبادان واقع در خیابان امیری، قطب تخصصی گیتار (کلاسیک، فلامنکو و پاپ)، پیانو، ویولن، سازهای کوبه‌ای (تنبک، دف، کاخون)، عود و دپارتمان موسیقی کودک است.' ),
		'chang_teachers_eyebrow'  => array( 'روتیتر بخش اساتید', 'هیئت علمی و شورای آموزشی چنگ' ),
		'chang_teachers_title_1'  => array( 'تیتر بخش اساتید (بخش اول)', 'اساتید برجسته به' ),
		'chang_teachers_title_2'  => array( 'تیتر بخش اساتید (بخش قرمز)', 'تفکیک شعبه خرمشهر و آبادان' ),
		'chang_teachers_desc'     => array( 'توضیحات بالای بخش اساتید', 'اساتید آموزشگاه موسیقی چنگ در دو شعبه خرمشهر و آبادان از میان فارغ‌التحصیلان دانشگاه‌های هنر و نوازندگان صاحب‌سبک صحنه برگزیده شده‌اند.' ),
		'chang_teachers_kh_note'  => array( 'توضیح نوار اساتید خرمشهر', 'اساتید مستقر در شعبه مرکزی خرمشهر — امکان رزرو جلسه تعیین سطح حضوری در روزهای اعلام‌شده.' ),
		'chang_teachers_ab_note'  => array( 'توضیح نوار اساتید آبادان', 'اساتید مستقر در شعبه آبادان — امکان رزرو جلسه تعیین سطح حضوری در روزهای اعلام‌شده.' ),
	);

	foreach ( $ct_fields as $id => $info ) {
		$wp_customize->add_setting( $id, array( 'default' => $info[1], 'sanitize_callback' => 'sanitize_textarea_field' ) );
		$wp_customize->add_control( $id, array( 'label' => $info[0], 'section' => 'chang_sec_courses_teachers', 'type' => 'textarea' ) );
	}

	// =========================================================================
	// SECTION 5: پیشینه، تایم‌لاین و منشور آموزشی (Story & Manifesto)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_story',
		array(
			'title'    => '۵. پیشینه، تایم‌لاین و منشور آموزشی',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 50,
		)
	);

	$story_fields = array(
		'chang_story_eyebrow'        => array( 'روتیتر پیشینه', 'روایت نوزده سال اصالت (۱۳۸۵ – ۱۴۰۴)' ),
		'chang_story_title_1'        => array( 'تیتر پیشینه (بخش اول)', 'میراث شنیداری' ),
		'chang_story_title_2'        => array( 'تیتر پیشینه (بخش قرمز)', 'خرمشهر و آبادان' ),
		'chang_story_lead'           => array( 'پاراگراف اول (بولد)', 'آموزشگاه موسیقی چنگ در سال ۱۳۸۵ با یک رؤیای روشن در خرمشهر بنیان نهاده شد: ایجاد فضایی آکادمیک، امن و اصیل که در آن موسیقی به عنوان یک هنر والای انسانی و علمی تدریس شود.' ),
		'chang_story_second'         => array( 'پاراگراف دوم', 'با استقبال گسترده خانواده‌ها و هنرجویان در جنوب خوزستان، فعالیت چنگ با راه‌اندازی شعبه تخصصی آبادان گسترش یافت.' ),
		'chang_story_main_image'     => array( 'آدرس تصویر اصلی بخش پیشینه', '/images/about-main.jpg' ),
		'chang_manifesto_quote'      => array( 'جمله اصلی منشور آموزشی چنگ', 'ما معتقدیم یادگیری موسیقی زمانی به ثمر می‌نشیند که سه ضلع «استاد صاحب‌سبک»، «سیلابس مدون ترمی» و «تجربه واقعی اجرای روی صحنه» در کنار هم قرار گیرند.' ),
	);

	foreach ( $story_fields as $id => $info ) {
		$wp_customize->add_setting( $id, array( 'default' => $info[1], 'sanitize_callback' => 'sanitize_textarea_field' ) );
		$wp_customize->add_control( $id, array( 'label' => $info[0], 'section' => 'chang_sec_story', 'type' => 'textarea' ) );
	}

	$default_timeline = array(
		1 => array( '۱۳۸۵', 'تأسیس شعبه مرکزی چنگ در خرمشهر', 'آغاز فعالیت رسمی با اخذ مجوز وزارت فرهنگ و ارشاد اسلامی و راه‌اندازی دپارتمان‌های سازهای ایرانی و کلاسیک.' ),
		2 => array( '۱۳۹۱', 'بنیان‌گذاری دپارتمان تخصصی موسیقی کودک (اُرف)', 'تجهیز نخستین کارگاه استاندارد موسیقی کودک در منطقه با سازهای کامل اُرف و متدهای روز تربیت شنوایی.' ),
		3 => array( '۱۳۹۶', 'افتتاح شعبه دوم در قلب آبادان', 'گسترش خانواده چنگ با راه‌اندازی شعبه آبادان و جذب کادر اساتید اختصاصی برای رفاه هنرجویان آبادانی.' ),
		4 => array( '۱۴۰۳', 'برگزاری چهل‌وپنجمین رسیتال فصلی و نوسازی دیجیتال', 'ارتقای تجهیزات آکوستیک هر دو شعبه و راه‌اندازی سامانه هوشمند تعیین سطح، استعلام شهریه و پرتال هنرجویان.' ),
	);

	foreach ( $default_timeline as $idx => $tl ) {
		$wp_customize->add_setting( "chang_tl_{$idx}_year", array( 'default' => $tl[0], 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp_customize->add_control( "chang_tl_{$idx}_year", array( 'label' => "تایم‌لاین {$idx}: سال", 'section' => 'chang_sec_story', 'type' => 'text' ) );

		$wp_customize->add_setting( "chang_tl_{$idx}_title", array( 'default' => $tl[1], 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp_customize->add_control( "chang_tl_{$idx}_title", array( 'label' => "تایم‌لاین {$idx}: عنوان", 'section' => 'chang_sec_story', 'type' => 'text' ) );

		$wp_customize->add_setting( "chang_tl_{$idx}_desc", array( 'default' => $tl[2], 'sanitize_callback' => 'sanitize_textarea_field' ) );
		$wp_customize->add_control( "chang_tl_{$idx}_desc", array( 'label' => "تایم‌لاین {$idx}: توضیحات", 'section' => 'chang_sec_story', 'type' => 'textarea' ) );
	}

	// =========================================================================
	// SECTION 6: شاخص‌ها و شمارنده‌های آماری (ProofStrip & Stats)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_stats',
		array(
			'title'    => '۶. شاخص‌ها و شمارنده‌های آماری',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 60,
		)
	);

	$default_counters = array(
		1 => array( 19, ' سال', 'سابقه فعالیت رسمی', 'از سال ۱۳۸۵ تا امروز در کنار هنرمندان جنوب' ),
		2 => array( 1250, '+', 'هنرجوی آموزش‌دیده', 'در دو شعبه فعال خرمشهر و آبادان' ),
		3 => array( 26, '+', 'استاد و مدرس تخصصی', 'کادر مجزا در دپارتمان‌های ایرانی، کلاسیک و کودک' ),
		4 => array( 48, '+', 'رسیتال و کنسرت برگزارشده', 'اجراهای صحنه‌ای فصلی و سالانه هنرجویان' ),
	);

	foreach ( $default_counters as $idx => $st ) {
		$wp_customize->add_setting( "chang_stat_{$idx}_target", array( 'default' => $st[0], 'sanitize_callback' => 'absint' ) );
		$wp_customize->add_control( "chang_stat_{$idx}_target", array( 'label' => "شمارنده {$idx}: عدد هدف", 'section' => 'chang_sec_stats', 'type' => 'number' ) );

		$wp_customize->add_setting( "chang_stat_{$idx}_suffix", array( 'default' => $st[1], 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp_customize->add_control( "chang_stat_{$idx}_suffix", array( 'label' => "شمارنده {$idx}: پسوند", 'section' => 'chang_sec_stats', 'type' => 'text' ) );

		$wp_customize->add_setting( "chang_stat_{$idx}_label", array( 'default' => $st[2], 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp_customize->add_control( "chang_stat_{$idx}_label", array( 'label' => "شمارنده {$idx}: عنوان", 'section' => 'chang_sec_stats', 'type' => 'text' ) );

		$wp_customize->add_setting( "chang_stat_{$idx}_sub", array( 'default' => $st[3], 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp_customize->add_control( "chang_stat_{$idx}_sub", array( 'label' => "شمارنده {$idx}: زیرنویس", 'section' => 'chang_sec_stats', 'type' => 'text' ) );
	}

	// =========================================================================
	// SECTION 7: کنسرت‌ها، پوستر اصلی و ویدیو (Events)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_events',
		array(
			'title'    => '۷. کنسرت اصلی و ویدیوی صحنه',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 70,
		)
	);

	$event_fields = array(
		'chang_ev_featured_title' => array( 'عنوان کنسرت / رسیتال اصلی', 'رسیتال بزرگ فصلی هنرجویان شعبه خرمشهر و آبادان' ),
		'chang_ev_featured_desc'  => array( 'توضیحات کنسرت اصلی', 'شبی به‌یادماندنی با اجرای تکنوازی و گروه‌نوازی منتخبی از هنرجویان پیانو، ویولن، گیتار، تار، سنتور و ارکستر کودکان اُرف.' ),
		'chang_ev_featured_date'  => array( 'تاریخ و ساعت برگزاری', 'پنج‌شنبه ۲۵ اسفند ۱۴۰۳ | ساعت ۱۸:۳۰' ),
		'chang_ev_featured_loc'   => array( 'مکان برگزاری کنسرت', 'سالن اصلی آمفی‌تئاتر خرمشهر' ),
		'chang_ev_featured_img'   => array( 'آدرس تصویر پوستر کنسرت اصلی', '/images/event-concert.jpg' ),
		'chang_ev_video_title'    => array( 'عنوان باکس ویدیو', 'طنین چنگ؛ گزیده‌ای از رسیتال سالانه ارکستر و تکنوازان' ),
		'chang_ev_video_sub'      => array( 'توضیح زیر ویدیو', 'کیفیت صدابرداری زنده از اجرای هنرجویان دوره‌های متوسطه و عالی بر روی صحنه' ),
	);

	foreach ( $event_fields as $id => $info ) {
		$wp_customize->add_setting( $id, array( 'default' => $info[1], 'sanitize_callback' => 'sanitize_textarea_field' ) );
		$wp_customize->add_control( $id, array( 'label' => $info[0], 'section' => 'chang_sec_events', 'type' => 'textarea' ) );
	}

	// =========================================================================
	// SECTION 8: متون بخش تماس و فوتر (Contact & Footer)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_footer',
		array(
			'title'    => '۸. متون بخش تماس، مجوز و فوتر',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 80,
		)
	);

	$footer_fields = array(
		'chang_contact_title_1'      => array( 'تیتر بخش تماس (بخش اول)', 'رزرو جلسه مشاوره،' ),
		'chang_contact_title_2'      => array( 'تیتر بخش تماس (بخش قرمز)', 'تعیین سطح و ارتباط با شعب' ),
		'chang_contact_desc'         => array( 'توضیحات بخش تماس', 'فرم زیر را در کمتر از یک دقیقه تکمیل کنید تا کارشناسان آموزشگاه چنگ (شعبه خرمشهر یا آبادان) برای هماهنگی روز و ساعت جلسه معارفه حضوری با شما تماس بگیرند.' ),
		'chang_footer_slogan'        => array( 'شعار بالای فوتر', 'نوزده سال اصالت، تخصص و عشق به موسیقی در خرمشهر و آبادان' ),
		'chang_footer_about'         => array( 'متن معرفی آموزشگاه در فوتر', 'آموزشگاه موسیقی چنگ با مجوز رسمی وزارت فرهنگ و ارشاد اسلامی، از سال ۱۳۸۵ با دو شعبه تخصصی در خرمشهر و آبادان، مرجع آموزش آکادمیک سازهای ایرانی، کلاسیک، جهانی و موسیقی کودک (اُرف) است.' ),
		'chang_footer_license_title' => array( 'عنوان باکس مجوز رسمی در فوتر', 'دارای مجوز رسمی درجه یک آموزشگاه‌های آزاد هنری' ),
		'chang_footer_license_sub'   => array( 'زیرعنوان باکس مجوز در فوتر', 'تأسیس ۱۳۸۵ • تحت نظارت وزارت فرهنگ و ارشاد اسلامی استان خوزستان' ),
		'chang_footer_copyright'     => array( 'متن کپی‌رایت فوتر', 'تمامی حقوق مادی و معنوی این وب‌سایت متعلق به آموزشگاه موسیقی چنگ (خرمشهر و آبادان) می‌باشد.' ),
	);

	foreach ( $footer_fields as $id => $info ) {
		$wp_customize->add_setting( $id, array( 'default' => $info[1], 'sanitize_callback' => 'sanitize_textarea_field' ) );
		$wp_customize->add_control( $id, array( 'label' => $info[0], 'section' => 'chang_sec_footer', 'type' => 'textarea' ) );
	}
}
add_action( 'customize_register', 'chang_customize_register' );
