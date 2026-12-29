<?php
/**
 * WordPress Customizer Configuration (نمایش -> سفارشی‌سازی)
 * Complete 100% WordPress control over every section, heading, image, video,
 * branch detail, portal card (1–7), proof strip, manifesto pillars, timeline,
 * stats, concerts, contact texts, and footer of Chang Music Academy.
 *
 * @package ChangMusicAcademy
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function chang_customize_register( $wp_customize ) {

	$wp_customize->add_panel(
		'chang_theme_options_panel',
		array(
			'title'       => 'تنظیمات جامع آموزشگاه موسیقی چنگ (۱۰۰٪ وردپرسی)',
			'description' => 'ویرایش تمامی متون، تصاویر، ویدیوها، آدرس شعب خرمشهر و آبادان، کارت‌های صفحه نخست، منشور، پیشینه، آمار، کنسرت‌ها و فوتر.',
			'priority'    => 10,
		)
	);

	// Helper to quickly add text/textarea settings
	$add_text_fields = function ( $section, $fields, $type = 'text' ) use ( $wp_customize ) {
		foreach ( $fields as $id => $info ) {
			$sanitize = ( 'textarea' === $type ) ? 'sanitize_textarea_field' : 'sanitize_text_field';
			$wp_customize->add_setting(
				$id,
				array(
					'default'           => $info[1],
					'sanitize_callback' => $sanitize,
				)
			);
			$wp_customize->add_control(
				$id,
				array(
					'label'   => $info[0],
					'section' => $section,
					'type'    => $type,
				)
			);
		}
	};

	$add_image_field = function ( $section, $id, $label, $default ) use ( $wp_customize ) {
		$wp_customize->add_setting(
			$id,
			array(
				'default'           => $default,
				'sanitize_callback' => 'chang_sanitize_asset_or_url',
			)
		);
		$wp_customize->add_control(
			new WP_Customize_Image_Control(
				$wp_customize,
				$id,
				array(
					'label'   => $label,
					'section' => $section,
				)
			)
		);
	};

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
	$add_text_fields(
		'chang_sec_general',
		array(
			'chang_site_name'         => array( 'نام رسمی آموزشگاه', 'آموزشگاه موسیقی چنگ' ),
			'chang_slogan'            => array( 'شعار رسمی آموزشگاه', 'با مجوز رسمی درجه یک وزارت فرهنگ و ارشاد اسلامی' ),
			'chang_phone'             => array( 'شماره تماس (انگلیسی برای تماس و واتساپ)', '09359352738' ),
			'chang_phone_display'     => array( 'شماره تماس نمایشی (فارسی)', '۰۹۳۵-۹۳۵-۲۷۳۸' ),
			'chang_working_hours'     => array( 'ساعات کاری هر دو شعبه', 'شنبه تا پنج‌شنبه: ۹:۰۰ تا ۱۳:۰۰ و ۱۶:۰۰ تا ۲۱:۰۰' ),
			'chang_placement_deposit' => array( 'مبلغ بیعانه تعیین سطح (تومان)', '150000' ),
			'chang_regular_tuition'   => array( 'شهریه پایه پیش‌فرض (تومان)', '2450000' ),
		)
	);

	// =========================================================================
	// SECTION 2: مشخصات و آدرس شعبه خرمشهر و آبادان
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_branches',
		array(
			'title'    => '۲. آدرس و شبکه‌های اجتماعی شعب',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 20,
		)
	);
	$add_text_fields(
		'chang_sec_branches',
		array(
			'chang_kh_name'         => array( 'عنوان شعبه خرمشهر', 'شعبه خرمشهر' ),
			'chang_kh_city'         => array( 'شهر شعبه خرمشهر', 'خرمشهر' ),
			'chang_kh_province'     => array( 'استان شعبه خرمشهر', 'خوزستان' ),
			'chang_kh_address'      => array( 'آدرس دقیق شعبه خرمشهر', 'میدان فرمانداری - مجتمع فرهنگی هنری خلیج فارس' ),
			'chang_kh_phone'        => array( 'تلفن اختصاصی شعبه خرمشهر (اختیاری)', '09359352738' ),
			'chang_kh_manager'      => array( 'نام مسئول / مدیر شعبه خرمشهر', '' ),
			'chang_kh_instagram_id' => array( 'آیدی اینستاگرام خرمشهر (بدون @)', 'chang_khorramshahr' ),
			'chang_ab_name'         => array( 'عنوان شعبه آبادان', 'شعبه آبادان' ),
			'chang_ab_city'         => array( 'شهر شعبه آبادان', 'آبادان' ),
			'chang_ab_province'     => array( 'استان شعبه آبادان', 'خوزستان' ),
			'chang_ab_address'      => array( 'آدرس دقیق شعبه آبادان', 'سه‌راه شاملو، نبش زمین چمن' ),
			'chang_ab_phone'        => array( 'تلفن اختصاصی شعبه آبادان (اختیاری)', '09359352738' ),
			'chang_ab_manager'      => array( 'نام مسئول / مدیر شعبه آبادان', '' ),
			'chang_ab_instagram_id' => array( 'آیدی اینستاگرام آبادان (بدون @)', 'chang_abadan' ),
			'chang_eitaa_id'        => array( 'آیدی کانال ایتا', '@Changabadan' ),
			'chang_eitaa_url'       => array( 'لینک کامل کانال ایتا', 'https://eitaa.com/Changabadan' ),
		)
	);

	// =========================================================================
	// SECTION 3: هدر صفحه اول و ۷ کارت پورتال (Hero)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_hero',
		array(
			'title'    => '۳. صفحه نخست و ۷ کارت دسترسی (Hero)',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 30,
		)
	);
	$add_text_fields(
		'chang_sec_hero',
		array(
			'chang_hero_main_title'    => array( 'تیتر اصلی زیر لوگوی چنگ', 'آموزشگاه موسیقی چنگ' ),
			'chang_hero_top_badge'     => array( 'زیرتیتر بالای صفحه', 'تأسیس ۱۳۸۵ • خرمشهر و آبادان • با مجوز رسمی درجه یک وزارت فرهنگ و ارشاد اسلامی' ),
			'chang_hero_subtitle'      => array( 'متن توضیح کوتاه زیر تیتر', 'نوزده سال اصالت در آموزش آکادمیک موسیقی در دو شعبه خرمشهر و آبادان' ),
			'chang_hero_secondary_cta' => array( 'متن دکمه اول (مشاهده سازها)', 'مشاهده سازها به تفکیک شعبه' ),
			'chang_hero_primary_cta'   => array( 'متن دکمه دوم (رزرو مشاوره)', 'رزرو جلسه مشاوره و تعیین سطح' ),
			'chang_hero_portal_label'  => array( 'عنوان بخش کارت‌های دسترسی سریع', 'پورتال دسترسی سریع به بخش‌های آکادمی' ),
		)
	);

	$default_portals = array(
		1 => array( 'سازها و دوره‌های آموزشی', 'برنامه کلاسی مجزای شعبه خرمشهر و شعبه آبادان + استعلام شهریه', '۱۲ دپارتمان فعال در دو شعبه' ),
		2 => array( 'اساتید و هیئت علمی', 'معرفی اساتید شعبه خرمشهر و شعبه آبادان، روزهای حضور و سوابق صحنه‌ای', '۲۵+ استاد برجسته دانشگاهی' ),
		3 => array( 'پرداخت آنلاین شهریه', 'پرداخت شهریه ترم و واریز بیعانه تعیین سطح به تفکیک شعبه', 'پرداخت امن شاپرک' ),
		4 => array( 'پیشینه، منشور و آمار چنگ', 'روایت ۱۹ سال فعالیت مستمر از ۱۳۸۵ تا امروز و استانداردهای آموزشی ما', 'تأسیس ۱۳۸۵ • خرمشهر و آبادان' ),
		5 => array( 'شاخص‌ها و آمار رسمی', 'کارنامه آموزشی و دست‌آوردهای هنرجویان در دو شعبه', 'کارنامه رسمی' ),
		6 => array( 'کنسرت‌ها و گالری اجراها', 'آرشیو رسیتال‌های فصلی، ویدیوی صحنه و آلبوم‌های تصویری', 'بیش از ۴۵ رسیتال رسمی' ),
		7 => array( 'ثبت‌نام، تعیین سطح و آدرس شعب', 'رزرو آنلاین جلسه معارفه، آدرس شعب خرمشهر و آبادان و تماس مستقیم', 'پاسخگویی همه‌روزه ۱۶ تا ۲۱' ),
	);
	foreach ( $default_portals as $idx => $p ) {
		$add_text_fields(
			'chang_sec_hero',
			array(
				"chang_portal_{$idx}_title"    => array( "کارت {$idx}: عنوان", $p[0] ),
				"chang_portal_{$idx}_subtitle" => array( "کارت {$idx}: توضیح", $p[1] ),
				"chang_portal_{$idx}_meta"     => array( "کارت {$idx}: زیرنویس گوشه", $p[2] ),
			)
		);
	}

	// =========================================================================
	// SECTION 4: نوار اعتبارسنجی صفحه نخست (Proof Strip)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_proof',
		array(
			'title'    => '۴. نوار اعتبارسنجی زیر هدر (Proof Strip)',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 35,
		)
	);
	$default_proof = array(
		1 => array( '۱۹ سال', 'سابقه درخشان آموزشی (از ۱۳۸۵)', 'نزدیک به دو دهه فعالیت مستمر و رسمی در تربیت نسل‌های پیاپی نوازندگان خرمشهر و آبادان.' ),
		2 => array( '۲ شعبه', 'حضور فعال در خرمشهر و آبادان', 'دسترسی آسان هنرجویان هر دو شهر به پلاتوهای آکوستیک، سازهای استاندارد و کادر آموزشی مجزا.' ),
		3 => array( '+۱۲۰۰', 'هنرجوی فعال و فارغ‌التحصیل صحنه', 'برگزاری منظم رسیتال‌های فصلی برای تجربه واقعی صحنه و دریافت گواهی پایان دوره.' ),
	);
	foreach ( $default_proof as $idx => $ps ) {
		$add_text_fields(
			'chang_sec_proof',
			array(
				"chang_proof_{$idx}_num"   => array( "آیتم {$idx}: عدد/شاخص", $ps[0] ),
				"chang_proof_{$idx}_title" => array( "آیتم {$idx}: عنوان", $ps[1] ),
				"chang_proof_{$idx}_desc"  => array( "آیتم {$idx}: توضیح", $ps[2] ),
			)
		);
	}

	// =========================================================================
	// SECTION 5: متون سرصفحه سازها و اساتید (۲ شعبه)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_courses_teachers',
		array(
			'title'    => '۵. سرصفحه بخش سازها و اساتید',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 40,
		)
	);
	$add_text_fields(
		'chang_sec_courses_teachers',
		array(
			'chang_courses_eyebrow'      => array( 'روتیتر بخش دوره‌ها', 'دپارتمان‌های تخصصی آموزشگاه موسیقی چنگ' ),
			'chang_courses_title_1'      => array( 'تیتر بخش دوره‌ها (بخش اول)', 'سازها و دوره‌های' ),
			'chang_courses_title_2'      => array( 'تیتر بخش دوره‌ها (بخش قرمز)', 'آموزشی به تفکیک شعبه' ),
			'chang_courses_desc'         => array( 'توضیحات بخش دوره‌ها', 'با توجه به تفاوت برنامه کلاسی و کادر اساتید در دو شعبه، لطفاً ابتدا شعبه مورد نظر خود (خرمشهر یا آبادان) را انتخاب نمایید.' ),
			'chang_courses_kh_tab'       => array( 'عنوان تب شعبه خرمشهر (دوره‌ها)', 'شعبه خرمشهر (مرکزی)' ),
			'chang_courses_ab_tab'       => array( 'عنوان تب شعبه آبادان (دوره‌ها)', 'شعبه آبادان (امیری)' ),
			'chang_courses_kh_bio'       => array( 'معرفی دپارتمان‌های خرمشهر', 'شعبه مرکزی خرمشهر مجهز به پلاتوی گروه‌نوازی، دپارتمان جامع سازهای ایرانی، پیانو آکوستیک، ویولن و کارگاه تخصصی موسیقی کودک (اُرف) است.' ),
			'chang_courses_ab_bio'       => array( 'معرفی دپارتمان‌های آبادان', 'شعبه آبادان قطب تخصصی گیتار (کلاسیک، فلامنکو و پاپ)، پیانو، ویولن، سازهای کوبه‌ای، عود و دپارتمان موسیقی کودک است.' ),
			'chang_teachers_eyebrow'     => array( 'روتیتر بخش اساتید', 'هیئت علمی و شورای آموزشی چنگ' ),
			'chang_teachers_title_1'     => array( 'تیتر بخش اساتید (بخش اول)', 'اساتید برجسته به' ),
			'chang_teachers_title_2'     => array( 'تیتر بخش اساتید (بخش قرمز)', 'تفکیک شعبه خرمشهر و آبادان' ),
			'chang_teachers_desc'        => array( 'توضیحات بخش اساتید', 'اساتید آموزشگاه موسیقی چنگ در دو شعبه خرمشهر و آبادان از میان فارغ‌التحصیلان دانشگاه‌های هنر و نوازندگان صاحب‌سبک صحنه برگزیده شده‌اند.' ),
			'chang_teachers_kh_tab'      => array( 'عنوان تب اساتید خرمشهر', 'اساتید شعبه خرمشهر' ),
			'chang_teachers_ab_tab'      => array( 'عنوان تب اساتید آبادان', 'اساتید شعبه آبادان' ),
			'chang_teachers_kh_note'     => array( 'توضیح نوار اساتید خرمشهر', 'اساتید مستقر در شعبه مرکزی خرمشهر — امکان رزرو جلسه تعیین سطح حضوری در روزهای اعلام‌شده.' ),
			'chang_teachers_ab_note'     => array( 'توضیح نوار اساتید آبادان', 'اساتید مستقر در شعبه آبادان — امکان رزرو جلسه تعیین سطح حضوری در روزهای اعلام‌شده.' ),
			'chang_teachers_cta_title'   => array( 'عنوان بنر مشاوره پایین بخش اساتید', 'تعیین سطح و مشاوره انتخاب استاد در شعبه دلخواه شما' ),
			'chang_teachers_cta_desc'    => array( 'توضیح بنر مشاوره پایین بخش اساتید', 'پیش از ثبت‌نام قطعی، یک جلسه معارفه و ارزیابی با استاد مربوطه در شعبه خرمشهر یا آبادان برای شما هماهنگ می‌شود.' ),
		),
		'textarea'
	);

	// =========================================================================
	// SECTION 6: پیشینه و تایم‌لاین (Story)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_story',
		array(
			'title'    => '۶. پیشینه، تصویر و تایم‌لاین (Story)',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 50,
		)
	);
	$add_text_fields(
		'chang_sec_story',
		array(
			'chang_story_eyebrow'         => array( 'روتیتر پیشینه', 'روایت نوزده سال اصالت (۱۳۸۵ – ۱۴۰۴)' ),
			'chang_story_title_1'         => array( 'تیتر پیشینه (بخش اول)', 'میراث شنیداری' ),
			'chang_story_title_2'         => array( 'تیتر پیشینه (بخش قرمز)', 'خرمشهر و آبادان' ),
			'chang_story_lead'            => array( 'پاراگراف اول', 'آموزشگاه موسیقی چنگ در سال ۱۳۸۵ با یک رؤیای روشن در خرمشهر بنیان نهاده شد: ایجاد فضایی آکادمیک، امن و اصیل.' ),
			'chang_story_second'          => array( 'پاراگراف دوم', 'با استقبال گسترده خانواده‌ها، فعالیت چنگ با راه‌اندازی شعبه تخصصی آبادان گسترش یافت.' ),
			'chang_story_caption_title'     => array( 'عنوان کپشن تصویر پیشینه', 'بازسازی تصویری پلاتوی مرکزی، پیانو دیواری و سازهای ایرانی' ),
			'chang_story_caption_sub'       => array( 'زیرعنوان کپشن تصویر پیشینه', 'نشست تمرین همنوازی استاد و هنرجویان در تالار آکوستیک آموزشگاه موسیقی چنگ' ),
			'chang_story_plate2_caption'    => array( 'کپشن تصویر دوم آرشیو (دست‌نویس نت)', 'دست‌نویس نت، مترونوم برنجی و مضراب چوبی' ),
			'chang_story_pull_quote'        => array( 'نقل‌قول برجسته بخش پیشینه', 'موسیقی در چنگ تنها نواختن نت نیست؛ تربیت گوش، صبر و حافظه فرهنگی یک نسل است.' ),
			'chang_story_pull_quote_author' => array( 'زیرنویس نقل‌قول برجسته', 'منش آموزشی آکادمی چنگ از نخستین روز تأسیس' ),
			'chang_story_era_start'         => array( 'سال شروع در نشان گاه‌شمار', '۱۳۸۵' ),
			'chang_story_era_end'           => array( 'سال پایان در نشان گاه‌شمار', '۱۴۰۴' ),
			'chang_story_era_caption'       => array( 'توضیح زیر سال‌های گاه‌شمار', 'گاه‌شمار رسمی آموزش موسیقی · خرمشهر و آبادان' ),
			'chang_story_commitment_title'  => array( 'عنوان بخش تعهد آموزشی', 'تعهد مستمر به اصالت آموزش' ),
			'chang_story_tl_eyebrow'        => array( 'روتیتر خط زمانی', 'خط زمانی و نقاط عطف' ),
			'chang_story_tl_title'          => array( 'عنوان خط زمانی', 'مسیر تکامل آکادمی چنگ' ),
			'chang_story_tl_subtitle'       => array( 'توضیح کوتاه خط زمانی', 'از نخستین کلاس‌های خرمشهر تا شکل‌گیری دو شعبه تخصصی در خرمشهر و آبادان' ),
		),
		'textarea'
	);
	$add_image_field( 'chang_sec_story', 'chang_story_main_image', 'تصویر اصلی بخش پیشینه (از کتابخانه رسانه)', '' );
	$add_image_field( 'chang_sec_story', 'chang_story_plate2_image', 'تصویر دوم آرشیو پیشینه (نت و ساز)', '' );
	$add_image_field( 'chang_sec_story', 'chang_story_plate3_image', 'تصویر سوم آرشیو پیشینه (همنوازی)', '' );

	$default_timeline = array(
		1 => array( '۱۳۸۵', 'تأسیس شعبه مرکزی چنگ در خرمشهر', 'آغاز فعالیت رسمی با اخذ مجوز وزارت فرهنگ و ارشاد اسلامی و راه‌اندازی دپارتمان‌های سازهای ایرانی و کلاسیک.' ),
		2 => array( '۱۳۹۱', 'بنیان‌گذاری دپارتمان تخصصی موسیقی کودک (اُرف)', 'تجهیز نخستین کارگاه استاندارد موسیقی کودک در منطقه با سازهای کامل اُرف و متدهای روز تربیت شنوایی.' ),
		3 => array( '۱۳۹۶', 'افتتاح شعبه دوم در قلب آبادان', 'گسترش خانواده چنگ با راه‌اندازی شعبه آبادان و جذب کادر اساتید اختصاصی برای رفاه هنرجویان آبادانی.' ),
		4 => array( '۱۴۰۳', 'برگزاری چهل‌وپنجمین رسیتال فصلی و نوسازی دیجیتال', 'ارتقای تجهیزات آکوستیک هر دو شعبه و راه‌اندازی سامانه هوشمند تعیین سطح، استعلام شهریه و پرتال هنرجویان.' ),
	);
	foreach ( $default_timeline as $idx => $tl ) {
		$add_text_fields(
			'chang_sec_story',
			array(
				"chang_tl_{$idx}_year"  => array( "تایم‌لاین {$idx}: سال", $tl[0] ),
				"chang_tl_{$idx}_title" => array( "تایم‌لاین {$idx}: عنوان", $tl[1] ),
			)
		);
		$add_text_fields(
			'chang_sec_story',
			array(
				"chang_tl_{$idx}_desc" => array( "تایم‌لاین {$idx}: توضیحات", $tl[2] ),
			),
			'textarea'
		);
	}

	// =========================================================================
	// SECTION 7: منشور آموزشی و اصول سه‌گانه (Manifesto)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_manifesto',
		array(
			'title'    => '۷. منشور آموزشی و ۳ اصل کلیدی',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 55,
		)
	);
	$add_text_fields(
		'chang_sec_manifesto',
		array(
			'chang_manifesto_eyebrow'       => array( 'روتیتر منشور', 'منشور آموزشی و فلسفه پداگوژی' ),
			'chang_manifesto_title_1'       => array( 'تیتر منشور (بخش اول)', 'چرا چنگ انتخاب اول' ),
			'chang_manifesto_title_2'       => array( 'تیتر منشور (بخش قرمز)', 'خانواده‌ها و هنرمندان است؟' ),
			'chang_manifesto_quote'         => array( 'جمله اصلی منشور آموزشی', 'ما معتقدیم یادگیری موسیقی زمانی به ثمر می‌نشیند که سه ضلع «استاد صاحب‌سبک»، «سیلابس مدون ترمی» و «تجربه واقعی اجرای روی صحنه» در کنار هم قرار گیرند.' ),
			'chang_manifesto_badge_year'    => array( 'متن نشان سال روی عکس', 'EST. 2006 • CHANG ACADEMY' ),
			'chang_manifesto_image_caption' => array( 'کپشن تصویر منشور', 'آموزش تک‌به‌تک (خصوصی) همراه با کارگاه‌های مستمر گروه‌نوازی' ),
		),
		'textarea'
	);
	$add_image_field( 'chang_sec_manifesto', 'chang_manifesto_image', 'تصویر بخش منشور (از کتابخانه رسانه)', '' );

	$default_pillars = array(
		1 => array( '۰۱', 'سیلابس آموزشی مکتوب و کارنامه ترمی', 'مسیر شفاف از جلسه اول تا اجرای صحنه', 'هر هنرجو در هر دو شعبه خرمشهر و آبادان دارای دفترچه سیلابس مشخص، اهداف ۱۰ جلسه‌ای و ارزیابی پایان ترم توسط شورای هنری است.' ),
		2 => array( '۰۲', 'کادر اساتید مجزا و تخصصی در هر شعبه', 'گزینش علمی و اخلاقی مدرسان', 'تمامی اساتید شعب خرمشهر و آبادان دارای تحصیلات دانشگاهی موسیقی یا سابقه برجسته صحنه‌ای هستند.' ),
		3 => array( '۰۳', 'رسیتال‌های فصلی و تقویت اعتمادبه‌نفس', 'موسیقی برای شنیده شدن روی صحنه است', 'هنرجویان چنگ در پایان هر فصل، در رسیتال‌های رسمی آموزشگاه روی سن می‌روند.' ),
	);
	foreach ( $default_pillars as $idx => $pil ) {
		$add_text_fields(
			'chang_sec_manifesto',
			array(
				"chang_pil_{$idx}_num"      => array( "اصل {$idx}: شماره", $pil[0] ),
				"chang_pil_{$idx}_title"    => array( "اصل {$idx}: عنوان", $pil[1] ),
				"chang_pil_{$idx}_subtitle" => array( "اصل {$idx}: زیرعنوان", $pil[2] ),
			)
		);
		$add_text_fields(
			'chang_sec_manifesto',
			array(
				"chang_pil_{$idx}_desc" => array( "اصل {$idx}: توضیحات", $pil[3] ),
			),
			'textarea'
		);
	}

	// =========================================================================
	// SECTION 8: شاخص‌ها و شمارنده‌های آماری (Stats)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_stats',
		array(
			'title'    => '۸. شاخص‌ها و شمارنده‌های آماری',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 60,
		)
	);
	$add_text_fields(
		'chang_sec_stats',
		array(
			'chang_stats_eyebrow'        => array( 'روتیتر بخش آمار', 'کارنامه رسمی در یک نگاه' ),
			'chang_stats_title'          => array( 'تیتر بخش آمار', 'آمار و شاخص‌های آکادمی موسیقی چنگ' ),
			'chang_stats_subtitle'       => array( 'توضیح بخش آمار', 'اعدادی که حاصل ۱۹ سال اعتماد مستمر خانواده‌های خرمشهر و آبادان به کیفیت آموزشی چنگ است.' ),
			'chang_stats_item_note'      => array( 'یادداشت زیر هر کارت آمار', 'ثبت‌شده در کارنامه آموزشی چنگ' ),
			'chang_stats_colophon_right' => array( 'متن راست پایین بخش آمار', 'گزارش عملکرد مستند شعب خرمشهر و آبادان · بازبینی سالانه تا ۱۴۰۴' ),
			'chang_stats_colophon_left'  => array( 'متن چپ پایین بخش آمار', 'مجوز رسمی وزارت فرهنگ و ارشاد اسلامی' ),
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
		$add_text_fields(
			'chang_sec_stats',
			array(
				"chang_stat_{$idx}_suffix" => array( "شمارنده {$idx}: پسوند", $st[1] ),
				"chang_stat_{$idx}_label"  => array( "شمارنده {$idx}: عنوان", $st[2] ),
				"chang_stat_{$idx}_sub"    => array( "شمارنده {$idx}: زیرنویس", $st[3] ),
			)
		);
	}

	// =========================================================================
	// SECTION 9: کنسرت اصلی، ویدیو و سرصفحه آلبوم‌ها (Events)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_events',
		array(
			'title'    => '۹. کنسرت اصلی، ویدیو و سرصفحه گالری‌ها',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 70,
		)
	);
	$add_text_fields(
		'chang_sec_events',
		array(
			'chang_ev_eyebrow'          => array( 'روتیتر بخش کنسرت‌ها', 'تقویم اجراها و آرشیو تصویری' ),
			'chang_ev_title_1'          => array( 'تیتر بخش کنسرت‌ها (بخش اول)', 'کنسرت‌ها، رسیتال‌ها و' ),
			'chang_ev_title_2'          => array( 'تیتر بخش کنسرت‌ها (بخش قرمز)', 'گالری صحنه چنگ' ),
			'chang_ev_desc'             => array( 'توضیح بالای بخش کنسرت‌ها', 'در آموزشگاه موسیقی چنگ، کلاس درس تنها نیمی از مسیر است؛ نیمه دیگر، درخشش هنرجویان بر روی صحنه‌ی کنسرت‌های فصلی خرمشهر و آبادان است.' ),
			'chang_ev_featured_badge_1' => array( 'برچسب رویداد ویژه ۱', 'رویداد پیش‌رو • هر دو شعبه' ),
			'chang_ev_featured_badge_2' => array( 'برچسب رویداد ویژه ۲', 'ظرفیت محدود سالن' ),
			'chang_ev_featured_title'   => array( 'عنوان کنسرت ویژه (در صورت انتخاب‌نکردن پست ویژه)', 'رسیتال بزرگ فصلی هنرجویان شعبه خرمشهر و آبادان' ),
			'chang_ev_featured_desc'    => array( 'توضیحات کنسرت ویژه', 'شبی به‌یادماندنی با اجرای تکنوازی و گروه‌نوازی منتخبی از هنرجویان پیانو، ویولن، گیتار، تار، سنتور و ارکستر کودکان اُرف.' ),
			'chang_ev_featured_date'    => array( 'تاریخ و ساعت برگزاری', 'پنج‌شنبه ۲۵ اسفند ۱۴۰۳ | ساعت ۱۸:۳۰' ),
			'chang_ev_featured_loc'     => array( 'مکان برگزاری کنسرت', 'سالن اصلی آمفی‌تئاتر خرمشهر' ),
			'chang_ev_video_badge'      => array( 'روتیتر باکس ویدیو', 'ویدیوی رسمی اجراهای صحنه‌ای' ),
			'chang_ev_video_title'      => array( 'عنوان باکس ویدیو', 'طنین چنگ؛ گزیده‌ای از رسیتال سالانه ارکستر و تکنوازان' ),
			'chang_ev_video_sub'        => array( 'توضیح زیر ویدیو', 'کیفیت صدابرداری زنده از اجرای هنرجویان دوره‌های متوسطه و عالی بر روی صحنه' ),
			'chang_ev_video_duration'   => array( 'مدت زمان ویدیو', '۰۴:۱۸ دقیقه' ),
			'chang_ev_video_url'        => array( 'آدرس مستقیم فایل ویدیو (MP4 / WebM آپلودشده در رسانه)', '' ),
			'chang_ev_gallery_eyebrow'  => array( 'روتیتر آلبوم‌ها', 'قاب‌های ماندگار از دو شعبه' ),
			'chang_ev_gallery_title'    => array( 'تیتر آلبوم‌ها', 'آلبوم تصویری اجراها و کارگاه‌ها' ),
			'chang_ev_gallery_subtitle' => array( 'توضیح کوتاه آلبوم‌ها', 'عکس‌های هر کنسرت را مستقیم ورق بزنید یا برای نمای کامل روی آن بزنید.' ),
		),
		'textarea'
	);
	$add_image_field( 'chang_sec_events', 'chang_ev_featured_img', 'تصویر پوستر کنسرت ویژه (از کتابخانه رسانه)', '' );
	$add_image_field( 'chang_sec_events', 'chang_ev_video_poster', 'تصویر کاور ویدیو (از کتابخانه رسانه)', '' );

	// =========================================================================
	// SECTION 10: متون بخش تماس و فوتر (Contact & Footer)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_footer',
		array(
			'title'    => '۱۰. متون بخش تماس، مجوز و فوتر',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 80,
		)
	);
	$add_text_fields(
		'chang_sec_footer',
		array(
			'chang_contact_eyebrow'      => array( 'روتیتر بخش تماس', 'پذیرش هنرجو در دو شعبه خرمشهر و آبادان' ),
			'chang_contact_title_1'      => array( 'تیتر بخش تماس (بخش اول)', 'رزرو جلسه مشاوره،' ),
			'chang_contact_title_2'      => array( 'تیتر بخش تماس (بخش قرمز)', 'تعیین سطح و ارتباط با شعب' ),
			'chang_contact_desc'         => array( 'توضیحات بخش تماس', 'فرم زیر را در کمتر از یک دقیقه تکمیل کنید تا کارشناسان آموزشگاه چنگ با شما تماس بگیرند.' ),
			'chang_contact_step_1'       => array( 'عنوان گام اول فرم', 'گام اول: انتخاب ساز، شعبه و رده سنی هنرجو' ),
			'chang_contact_step_2'       => array( 'عنوان گام دوم فرم', 'گام دوم: ثبت نام و شماره تماس جهت هماهنگی تایم حضوری' ),
			'chang_footer_slogan'        => array( 'شعار بالای فوتر', 'نوزده سال اصالت، تخصص و عشق به موسیقی در خرمشهر و آبادان' ),
			'chang_footer_about'         => array( 'متن معرفی آموزشگاه در فوتر', 'آموزشگاه موسیقی چنگ با مجوز رسمی وزارت فرهنگ و ارشاد اسلامی، از سال ۱۳۸۵ با دو شعبه تخصصی در خرمشهر و آبادان فعالیت می‌کند.' ),
			'chang_footer_license_title'    => array( 'عنوان باکس مجوز رسمی', 'دارای مجوز رسمی درجه یک آموزشگاه‌های آزاد هنری' ),
			'chang_footer_license_sub'      => array( 'زیرعنوان باکس مجوز', 'تأسیس ۱۳۸۵ • تحت نظارت وزارت فرهنگ و ارشاد اسلامی استان خوزستان' ),
			'chang_footer_location_summary' => array( 'خلاصه موقعیت جغرافیایی در فوتر', 'خرمشهر و آبادان، خوزستان' ),
			'chang_footer_copyright'        => array( 'متن کپی‌رایت فوتر', 'تمامی حقوق مادی و معنوی این وب‌سایت متعلق به آموزشگاه موسیقی چنگ (خرمشهر و آبادان) می‌باشد.' ),
		),
		'textarea'
	);

	// =========================================================================
	// SECTION 11: متون درگاه پرداخت آنلاین شهریه و رزرو (Payment Gateway Hall)
	// =========================================================================
	$wp_customize->add_section(
		'chang_sec_payment',
		array(
			'title'    => '۱۱. متون پرداخت آنلاین شهریه و تعیین سطح',
			'panel'    => 'chang_theme_options_panel',
			'priority' => 90,
		)
	);
	$add_text_fields(
		'chang_sec_payment',
		array(
			'chang_gw_eyebrow'        => array( 'روتیتر بخش پرداخت', 'پرداخت آنلاین رسمی · دو شعبه آبادان و خرمشهر' ),
			'chang_gw_title_1'        => array( 'تیتر بخش پرداخت (بخش اول)', 'پرداخت آنلاین' ),
			'chang_gw_title_2'        => array( 'تیتر بخش پرداخت (بخش قرمز)', 'شهریه و رزرو' ),
			'chang_gw_desc'           => array( 'توضیحات اصلی بخش پرداخت', 'ابتدا شعبه خود را انتخاب کنید، سپس می‌توانید شهریه ترم دوره‌های همان شعبه یا بیعانه رزرو جلسه تعیین سطح را به‌صورت آنلاین پرداخت نمایید.' ),
			'chang_gw_placement_desc' => array( 'توضیحات کارت بیعانه تعیین سطح', 'مبلغ بیعانه تعیین سطح پس از ثبت‌نام قطعی به‌طور کامل از شهریه ترم اول شما کسر می‌شود. ساز یا دوره مدنظرتان را انتخاب کنید و مبلغ را آنلاین پرداخت کنید.' ),
		),
		'textarea'
	);
}
add_action( 'customize_register', 'chang_customize_register' );
