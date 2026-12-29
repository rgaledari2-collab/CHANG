<?php
/**
 * Default Data Seeder for Khorramshahr & Abadan Courses, Teachers & Gallery
 * Automatically seeds initial data when the theme is activated in WordPress.
 *
 * @package ChangMusicAcademy
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function chang_get_default_courses_seed() {
	return array(
		// ================= KHORRAMSHAHR COURSES =================
		array(
			'id'             => 'kh-piano-classical',
			'title'          => 'پیانو کلاسیک و معاصر',
			'category'       => 'سازهای کلاویه‌ای',
			'branch'         => 'khorramshahr',
			'branchSchedule' => 'شنبه، دوشنبه و چهارشنبه | ۱۶:۰۰ تا ۲۱:۰۰',
			'instructorName' => 'استاد سیاوش راد / استاد نیلوفر جاوید',
			'shortDesc'      => 'آموزش جامع پیانو از تکنیک‌های پایه انگشت‌گذاری (هانون و چرنی) تا اجرای قطعات رپرتوار کلاسیک، رمانتیک و تنظیم‌های معاصر ایرانی در شعبه مرکزی خرمشهر.',
			'bullets'        => array(
				'اصلاح استایل نشستن، فرم مچ و استقلال انگشتان دو دست از جلسه نخست',
				'آموزش همزمان دشیفراژ (سایت‌ریدینگ)، سولفژ کاربردی و هارمونی پشت ساز',
			),
			'ageRange'       => '۸ سال به بالا',
			'level'          => 'مقدماتی تا عالی',
			'instrumentType' => 'keyboard',
			'tuitionFee'     => 2850000,
			'sessionCount'   => 10,
			'image'          => 'images/course-piano.webp',
			'syllabus'       => array(
				array( 'id' => 'm1', 'title' => 'ترم ۱ تا ۲: شناخت کلاویه و نت‌خوانی پایه در کلید سل و فا', 'desc' => 'تسلط بر متدهای Beyer و Thompson' ),
				array( 'id' => 'm2', 'title' => 'ترم ۳ تا ۵: تکنیک‌های سرعت، پدال‌گیری و قطعات کلاسیک', 'desc' => 'اتودهای چرنی اپوس ۵۹۹ و سوناتین‌های کلمنتی' ),
			),
		),
		array(
			'id'             => 'kh-tar-setar',
			'title'          => 'تار و سه‌تار (مکتب اصیل ایرانی)',
			'category'       => 'موسیقی دستگاهی ایران',
			'branch'         => 'khorramshahr',
			'branchSchedule' => 'یکشنبه، سه‌شنبه و پنج‌شنبه | ۱۷:۰۰ تا ۲۱:۰۰',
			'instructorName' => 'استاد سهراب پورناظری‌نژاد',
			'shortDesc'      => 'فرصتی کم‌نظیر در شعبه خرمشهر برای یادگیری مضراب‌نوازی اصیل، شناخت گوشه‌ها، ردیف میرزاعبدالله و بداهه‌نوازی در دستگاه‌های موسیقی ایرانی.',
			'bullets'        => array(
				'آموزش دقیق دست‌گرفتن ساز، زاویه مضراب و تکنیک‌های ریز، دراب و شلال',
				'تدریس گام‌به‌گام کتاب‌های هنرستان موسیقی ملی به همراه تجزیه و تحلیل مدال',
			),
			'ageRange'       => '۱۰ سال به بالا',
			'level'          => 'مقدماتی تا عالی',
			'instrumentType' => 'string',
			'tuitionFee'     => 2450000,
			'sessionCount'   => 10,
			'image'          => 'images/course-tar.webp',
			'syllabus'       => array(
				array( 'id' => 'm1', 'title' => 'ترم ۱ تا ۲: مبانی مضراب‌گیری و قطعات چهارمضراب ساده', 'desc' => 'کتاب اول هنرستان در دستگاه شور و همایون' ),
				array( 'id' => 'm2', 'title' => 'ترم ۳ تا ۵: شناخت دستان‌بندی کامل و تصانیف قدما', 'desc' => 'آثار درویش‌خان، عارف قزوینی و علینقی وزیری' ),
			),
		),
		array(
			'id'             => 'kh-santoor-kamancheh',
			'title'          => 'سنتور و کمانچه تخصصی',
			'category'       => 'موسیقی دستگاهی ایران',
			'branch'         => 'khorramshahr',
			'branchSchedule' => 'شنبه و سه‌شنبه | ۱۶:۳۰ تا ۲۰:۳۰',
			'instructorName' => 'استاد ارغوان رستگار',
			'shortDesc'      => 'آموزش سنتور بر پایه دستور سنتور استاد فرامرز پایور و پشنگ کامکار، و کمانچه‌نوازی به شیوه مکتب بهاری و کلهر در شعبه خرمشهر.',
			'bullets'        => array(
				'کوک کردن دقیق سنتور و شناخت خرک‌ها، مضراب‌گیری نرم و توازن دو دست',
				'آموزش آرشه‌کشی اصولی کمانچه، اینتوناسیون دقیق و ویبراتوی ایرانی',
			),
			'ageRange'       => '۹ سال به بالا',
			'level'          => 'مقدماتی تا عالی',
			'instrumentType' => 'string',
			'tuitionFee'     => 2450000,
			'sessionCount'   => 10,
			'image'          => 'images/course-santoor.webp',
			'syllabus'       => array(
				array( 'id' => 'm1', 'title' => 'ترم ۱ تا ۲: دستور سنتور پایور / شیوه کمانچه‌نوازی', 'desc' => 'تثبیت استایل مضراب و آرشه' ),
			),
		),
		array(
			'id'             => 'kh-violin-cello',
			'title'          => 'ویولن و ویولنسل (کلاسیک و ایرانی)',
			'category'       => 'سازهای زهی آرشه‌ای',
			'branch'         => 'khorramshahr',
			'branchSchedule' => 'یکشنبه و چهارشنبه | ۱۶:۰۰ تا ۲۱:۰۰',
			'instructorName' => 'استاد کیانوش شهبازی',
			'shortDesc'      => 'آموزش آکادمیک ویولن (متد لئوپولد اوئر و سوزوکی) و ویولنسل با تمرکز بر تربیت شنوایی دقیق در شعبه خرمشهر.',
			'bullets'        => array(
				'کنترل وزن و زاویه آرشه برای تولید صدای شفاف و بدون خش از ماه اول',
				'امکان انتخاب مسیر تخصصی کلاسیک جهانی یا ویولن ایرانی (مکتب صبا و یاحقی)',
			),
			'ageRange'       => '۷ سال به بالا',
			'level'          => 'مقدماتی تا عالی',
			'instrumentType' => 'violin',
			'tuitionFee'     => 2750000,
			'sessionCount'   => 10,
			'image'          => 'images/course-violin.webp',
			'syllabus'       => array(
				array( 'id' => 'm1', 'title' => 'ترم ۱ تا ۲: آناتومی دست چپ و راست و آرشه‌کشی روی سیم‌های آزاد', 'desc' => 'متد Suzuki جلد ۱ و Le Violon جلد ۱' ),
			),
		),
		array(
			'id'             => 'kh-orff-children',
			'title'          => 'موسیقی کودک و اُرف-شول‌ورک (Orff)',
			'category'       => 'دپارتمان تخصصی کودک',
			'branch'         => 'khorramshahr',
			'branchSchedule' => 'شنبه، دوشنبه و چهارشنبه | ۱۵:۳۰ تا ۱۸:۳۰',
			'instructorName' => 'استاد مهسا طاهری',
			'shortDesc'      => 'بیدار کردن هوش موسیقایی، هماهنگی عصب و عضله و پرورش ریتم و خلاقیت کودکان ۳ تا ۹ سال در شعبه خرمشهر.',
			'bullets'        => array(
				'آموزش ریتم‌خوانی و نت‌خوانی از طریق بازی‌های هدفمند حرکتی، شعر و رنگ',
				'نوازندگی با بلز، زایلوفون، متالوفون، فلوت ریکوردر و سازهای کوبه‌ای ارف',
			),
			'ageRange'       => '۳ تا ۹ سال',
			'level'          => 'مقدماتی تا پیشرفته کودک',
			'instrumentType' => 'child',
			'tuitionFee'     => 1950000,
			'sessionCount'   => 10,
			'image'          => 'images/course-orff.webp',
			'syllabus'       => array(
				array( 'id' => 'm1', 'title' => 'سطح ۱ و ۲: درک ضرب‌آهنگ، بلزنوازی و نت‌خوانی رنگی', 'desc' => 'ویژه کودکان ۳ تا ۹ سال' ),
			),
		),
		array(
			'id'             => 'kh-vocal-solfege',
			'title'          => 'آواز ایرانی، صداسازی کلاسیک و سولفژ',
			'category'       => 'آواز و علوم نظری',
			'branch'         => 'khorramshahr',
			'branchSchedule' => 'پنج‌شنبه‌ها | ۱۶:۰۰ تا ۲۰:۳۰',
			'instructorName' => 'استاد بهرام یزدان‌پناه',
			'shortDesc'      => 'تربیت حنجره، تنفس دیافراگمی، رزونانس صدا، تحریرهای آواز اصیل ایرانی و دوره‌های جامع سولفژ در شعبه خرمشهر.',
			'bullets'        => array(
				'تکنیک‌های علمی گرم‌کردن حنجره و گسترش وسعت صدایی',
				'آموزش ردیف آوازی استاد دوامی و استاد شجریان به همراه سولفژ پوزولی',
			),
			'ageRange'       => '۱۲ سال به بالا',
			'level'          => 'مقدماتی تا عالی',
			'instrumentType' => 'vocal',
			'tuitionFee'     => 2350000,
			'sessionCount'   => 10,
			'image'          => 'images/course-vocal.webp',
			'syllabus'       => array(
				array( 'id' => 'm1', 'title' => 'ترم ۱ تا ۲: تنفس دیافراگمی، صداسازی پایه و سولفژ', 'desc' => 'شناخت رزوناتورهای صورت و سینه' ),
			),
		),

		// ================= ABADAN COURSES =================
		array(
			'id'             => 'ab-guitar-flamenco-pop',
			'title'          => 'گیتار کلاسیک، فلامنکو و آکوستیک',
			'category'       => 'سازهای زهی مضرابی',
			'branch'         => 'abadan',
			'branchSchedule' => 'شنبه، دوشنبه و چهارشنبه | ۱۷:۰۰ تا ۲۱:۳۰',
			'instructorName' => 'استاد رامین فرهادپور',
			'shortDesc'      => 'دپارتمان تخصصی گیتار در شعبه آبادان: آموزش آکادمیک گیتار کلاسیک، تکنیک‌های پرصلابت فلامنکو و آکوردنوازی پاپ.',
			'bullets'        => array(
				'آموزش تفکیک‌شده‌ی سه سبک کلاسیک، فلامنکو و پاپ بر اساس علاقه هنرجو در شعبه آبادان',
				'تمرینات تخصصی دست راست و چپ، آرپژنوازی پیشرفته و ریتم‌شناسی کاربردی',
			),
			'ageRange'       => '۸ سال به بالا',
			'level'          => 'مقدماتی تا عالی',
			'instrumentType' => 'guitar',
			'tuitionFee'     => 2550000,
			'sessionCount'   => 10,
			'image'          => 'images/course-guitar.webp',
			'syllabus'       => array(
				array( 'id' => 'm1', 'title' => 'ترم ۱ تا ۲: استایل صحیح دست، نت‌خوانی در پوزیسیون اول و تکنیک تیراندو و آپویاندو', 'desc' => 'قطعات پایه کارکاسی و سگویا' ),
			),
		),
		array(
			'id'             => 'ab-piano-jazz-classic',
			'title'          => 'پیانو کلاسیک، پاپ و هارمونی کاربردی',
			'category'       => 'سازهای کلاویه‌ای',
			'branch'         => 'abadan',
			'branchSchedule' => 'یکشنبه، سه‌شنبه و پنج‌شنبه | ۱۶:۰۰ تا ۲۱:۰۰',
			'instructorName' => 'استاد نیلوفر جاوید / استاد مانی تجدد',
			'shortDesc'      => 'ویژه هنرجویان شعبه آبادان: آموزش پیانو از صفر تا سطح پیشرفته به همراه آکوردشناسی، همراهی آواز و اجرای قطعات سینمایی و کلاسیک.',
			'bullets'        => array(
				'کلاس‌های مجهز به پیانوهای آکوستیک استاندارد در شعبه آبادان',
				'آموزش همزمان نت‌خوانی دقیق کلاسیک و مهارت آکوردگیری و تنظیم پشت پیانو',
			),
			'ageRange'       => '۷ سال به بالا',
			'level'          => 'مقدماتی تا عالی',
			'instrumentType' => 'keyboard',
			'tuitionFee'     => 2850000,
			'sessionCount'   => 10,
			'image'          => 'images/course-piano.webp',
			'syllabus'       => array(
				array( 'id' => 'm1', 'title' => 'ترم ۱ تا ۲: آشنایی با کلاویه، نت‌خوانی دو دست و قطعات ملودیک پایه', 'desc' => 'متد Alfred و تمرینات هانون' ),
			),
		),
		array(
			'id'             => 'ab-percussion-tonbak-daf',
			'title'          => 'تنبک، دف، کاخون و پرکاشن',
			'category'       => 'سازهای کوبه‌ای و ریتمیک',
			'branch'         => 'abadan',
			'branchSchedule' => 'شنبه و چهارشنبه | ۱۶:۳۰ تا ۲۰:۳۰',
			'instructorName' => 'استاد فرزاد بهبهانی',
			'shortDesc'      => 'مرکز تخصصی سازهای کوبه‌ای در شعبه آبادان: آموزش تنبک به شیوه استاد بهمن رجبی و حسین تهرانی، دف‌نوازی و کاخون.',
			'bullets'        => array(
				'تسلط بر متر و ریتم‌های ساده، ترکیبی و لنگ با متدهای نوین ریتم‌خوانی',
				'حضور در گروه کوبه‌ای و دف‌نوازان شعبه آبادان جهت اجراهای صحنه‌ای',
			),
			'ageRange'       => '۶ سال به بالا',
			'level'          => 'مقدماتی تا عالی',
			'instrumentType' => 'percussion',
			'tuitionFee'     => 2150000,
			'sessionCount'   => 10,
			'image'          => 'images/course-percussion.webp',
			'syllabus'       => array(
				array( 'id' => 'm1', 'title' => 'ترم ۱ تا ۲: استایل دست‌ها، صداهای اصلی و ریتم‌خوانی پایه', 'desc' => 'متد حسین تهرانی و بیژن کامکار' ),
			),
		),
		array(
			'id'             => 'ab-violin-pop-classic',
			'title'          => 'ویولن کلاسیک و نئوکلاسیک',
			'category'       => 'سازهای زهی آرشه‌ای',
			'branch'         => 'abadan',
			'branchSchedule' => 'دوشنبه و پنج‌شنبه | ۱۶:۰۰ تا ۲۱:۰۰',
			'instructorName' => 'استاد کیانوش شهبازی / استاد سارا مهرجو',
			'shortDesc'      => 'آموزش گام‌به‌گام ویولن در شعبه آبادان با متد استاندارد جهانی، تمرکز ویژه بر ژوست‌نوازی، سونوریته شفاف و اجرای قطعات ماندگار.',
			'bullets'        => array(
				'اصلاح کامل استایل قرارگیری ویولن روی شانه و فرم استاندارد دست راست روی آرشه',
				'همنوازی دوئت ویولن و پیانو در کلاس‌های شعبه آبادان',
			),
			'ageRange'       => '۷ سال به بالا',
			'level'          => 'مقدماتی تا عالی',
			'instrumentType' => 'violin',
			'tuitionFee'     => 2750000,
			'sessionCount'   => 10,
			'image'          => 'images/course-violin.webp',
			'syllabus'       => array(
				array( 'id' => 'm1', 'title' => 'ترم ۱ تا ۲: کنترل آرشه و انگشت‌گذاری اول تا چهارم روی چهار سیم', 'desc' => 'متد Suzuki ۱' ),
			),
		),
		array(
			'id'             => 'ab-orff-kids',
			'title'          => 'موسیقی کودک، بلز و استعدادیابی (شعبه آبادان)',
			'category'       => 'دپارتمان تخصصی کودک',
			'branch'         => 'abadan',
			'branchSchedule' => 'یکشنبه و سه‌شنبه | ۱۶:۰۰ تا ۱۹:۰۰',
			'instructorName' => 'استاد نگین درخشان',
			'shortDesc'      => 'کلاس‌های شاد و تخصصی موسیقی کودک (ارف) ویژه خانواده‌های آبادانی؛ پرورش هوش شنیداری، ریتم، تمرکز و اعتمادبه‌نفس کودکان ۳ تا ۹ سال.',
			'bullets'        => array(
				'فضای اختصاصی و ایمن کودک در شعبه آبادان',
				'آموزش شعرخوانی ریتمیک، بلز، زایلوفون، فلوت ریکوردر و تئاتر موزیکال کودک',
			),
			'ageRange'       => '۳ تا ۹ سال',
			'level'          => 'مقدماتی تا پیشرفته کودک',
			'instrumentType' => 'child',
			'tuitionFee'     => 1950000,
			'sessionCount'   => 10,
			'image'          => 'images/course-orff.webp',
			'syllabus'       => array(
				array( 'id' => 'm1', 'title' => 'سطح ۱ تا ۳: بازی‌های ریتمیک، بلزنوازی و فلوت ریکوردر', 'desc' => 'ویژه سنین ۳ تا ۹ سال' ),
			),
		),
		array(
			'id'             => 'ab-setar-oud',
			'title'          => 'سه‌تار، عود (بربط) و موسیقی مقامی جنوب',
			'category'       => 'موسیقی دستگاهی ایران',
			'branch'         => 'abadan',
			'branchSchedule' => 'سه‌شنبه و پنج‌شنبه | ۱۷:۳۰ تا ۲۱:۰۰',
			'instructorName' => 'استاد سهراب پورناظری‌نژاد / استاد حامد بوشهری',
			'shortDesc'      => 'آموزش تخصصی سه‌تار و عود (بربط) در شعبه آبادان با نگاهی ویژه به ردیف موسیقی ایرانی و نغمه‌های اصیل جنوب و خوزستان.',
			'bullets'        => array(
				'آموزش تکنیک‌های مضراب‌گیری عود به شیوه مکتب منصور نریمان و نصیر شماع',
				'تدریس سه‌تار از مقدماتی تا ردیف‌نوازی و بداهه‌نوازی در مقام‌های ایرانی',
			),
			'ageRange'       => '۱۰ سال به بالا',
			'level'          => 'مقدماتی تا عالی',
			'instrumentType' => 'string',
			'tuitionFee'     => 2450000,
			'sessionCount'   => 10,
			'image'          => 'images/course-oud.webp',
			'syllabus'       => array(
				array( 'id' => 'm1', 'title' => 'ترم ۱ تا ۲: شناخت ساز، مضراب‌گیری صحیح و نت‌خوانی در پوزیسیون اول', 'desc' => 'متد هنرستان برای عود و سه‌تار' ),
			),
		),
	);
}

function chang_get_default_teachers_seed() {
	return array(
		// ================= KHORRAMSHAHR TEACHERS =================
		array(
			'id'              => 't-kh-1',
			'name'            => 'استاد سیاوش راد',
			'role'            => 'سرپرست دپارتمان پیانو و هارمونی',
			'specialty'       => 'پیانو کلاسیک، هارمونی و آهنگسازی',
			'branch'          => 'khorramshahr',
			'attendanceDays'  => 'شنبه، دوشنبه و چهارشنبه (شعبه خرمشهر)',
			'image'           => 'images/teacher-siavash.webp',
			'experienceYears' => 18,
			'education'       => 'کارشناسی ارشد نوازندگی پیانو از دانشگاه هنر تهران',
			'stageRecords'    => array(
				'تکنواز پیانو در تالار رودکی و فرهنگسرای نیاوران (۱۳۹۴ تا ۱۴۰۱)',
				'رهبر و تنظیم‌کننده ارکستر مجلسی چنگ در ۶ دوره رسیتال سالانه خرمشهر',
			),
			'pedagogy'        => 'تمرکز بر درک ساختار هارمونیک قطعه، رهایی عضلات دست و پرورش بیان موسیقایی منحصر‌به‌فرد در هر هنرجو.',
			'courseName'      => 'پیانو کلاسیک و معاصر',
		),
		array(
			'id'              => 't-kh-2',
			'name'            => 'استاد سهراب پورناظری‌نژاد',
			'role'            => 'استاد ارشد دپارتمان موسیقی دستگاهی',
			'specialty'       => 'تار، سه‌تار و ردیف‌نوازی ایرانی',
			'branch'          => 'khorramshahr',
			'attendanceDays'  => 'یکشنبه، سه‌شنبه و پنج‌شنبه (شعبه خرمشهر)',
			'image'           => 'images/teacher-sohrab.webp',
			'experienceYears' => 22,
			'education'       => 'فارغ‌التحصیل ممتاز هنرستان عالی موسیقی و کارشناس نوازندگی ایرانی',
			'stageRecords'    => array(
				'بیش از دو دهه سابقه اجرا و کنسرت‌های پژوهشی موسیقی دستگاهی در خوزستان و تهران',
				'پرورش بیش از ۴۰ هنرجوی راه‌یافته به دانشگاه‌های موسیقی و جشنواره‌های ملی جوان',
			),
			'pedagogy'        => 'پیوند میان انضباط تکنیکی مکتب هنرستان با روح آزاد بداهه‌نوازی و شناخت عمیق ردیف موسیقی اصیل ایران.',
			'courseName'      => 'تار و سه‌تار (مکتب اصیل ایرانی)',
		),
		array(
			'id'              => 't-kh-3',
			'name'            => 'استاد ارغوان رستگار',
			'role'            => 'مدرس تخصصی سنتور و کمانچه',
			'specialty'       => 'سنتور، کمانچه و گروه‌نوازی ایرانی',
			'branch'          => 'khorramshahr',
			'attendanceDays'  => 'شنبه و سه‌شنبه (شعبه خرمشهر)',
			'image'           => 'images/teacher-arghavan.webp',
			'experienceYears' => 14,
			'education'       => 'کارشناسی نوازندگی ساز ایرانی از دانشگاه فرهنگ و هنر',
			'stageRecords'    => array(
				'سرپرست گروه همنوازی سازهای مضرابی و آرشه‌ای آموزشگاه موسیقی چنگ',
				'کسب مقام اول تکنوازی سنتور در جشنواره موسیقی منطقه‌ای جنوب کشور',
			),
			'pedagogy'        => 'آموزش گام‌به‌گام با حوصله و دقت بالا در کوک، مضراب‌گذاری متوازن و تقویت اعتمادبه‌نفس هنرجو.',
			'courseName'      => 'سنتور و کمانچه تخصصی',
		),
		array(
			'id'              => 't-kh-4',
			'name'            => 'استاد مهسا طاهری',
			'role'            => 'مدیر دپارتمان تخصصی موسیقی کودک (خرمشهر)',
			'specialty'       => 'موسیقی کودک (متد کارل اُرف)، بلز و فلوت ریکوردر',
			'branch'          => 'khorramshahr',
			'attendanceDays'  => 'شنبه، دوشنبه و چهارشنبه (شعبه خرمشهر)',
			'image'           => 'images/teacher-mahsa.webp',
			'experienceYears' => 11,
			'education'       => 'دارای گواهینامه بین‌المللی پداگوژی اُرف-شول‌ورک و روان‌شناسی تربیتی کودک',
			'stageRecords'    => array(
				'طراح و کارگردان بیش از ۲۰ کنسرت و نمایش موزیکال کودک در خرمشهر و آبادان',
				'آموزش بیش از ۵۰۰ کودک و هدایت موفق آن‌ها به سازهای تخصصی پیانو، ویولن و گیتار',
			),
			'pedagogy'        => 'آموزش بدون استرس از طریق بازی، داستان‌پردازی ریتمیک و مشارکت گروهی.',
			'courseName'      => 'موسیقی کودک و اُرف-شول‌ورک (Orff)',
		),

		// ================= ABADAN TEACHERS =================
		array(
			'id'              => 't-ab-1',
			'name'            => 'استاد رامین فرهادپور',
			'role'            => 'سرپرست دپارتمان گیتار (شعبه آبادان)',
			'specialty'       => 'گیتار فلامنکو، کلاسیک و آکوستیک',
			'branch'          => 'abadan',
			'attendanceDays'  => 'شنبه، دوشنبه و چهارشنبه (شعبه آبادان)',
			'image'           => 'images/teacher-ramin.webp',
			'experienceYears' => 16,
			'education'       => 'کارشناس موسیقی و پژوهشگر سبک‌های فلامنکو و کلاسیک اسپانیا',
			'stageRecords'    => array(
				'بنیان‌گذار و سولیست کوارتت گیتار فلامنکو جنوب با اجراهای متعدد در آبادان، اهواز و شیراز',
				'برگزاری مسترکلاس‌های تخصصی تکنیک و کمپاس فلامنکو در آموزشگاه چنگ',
			),
			'pedagogy'        => 'تفکیک دقیق تکنیک دست راست و چپ، آموزش علمی ریتم و کمپاس، و رساندن هنرجو به استقلال کامل در اجرا.',
			'courseName'      => 'گیتار کلاسیک، فلامنکو و آکوستیک',
		),
		array(
			'id'              => 't-ab-2',
			'name'            => 'استاد نیلوفر جاوید',
			'role'            => 'استاد پیانو و سولفژ (شعبه آبادان)',
			'specialty'       => 'پیانو کلاسیک، نئوکلاسیک و تربیت شنوایی',
			'branch'          => 'abadan',
			'attendanceDays'  => 'یکشنبه، سه‌شنبه و پنج‌شنبه (شعبه آبادان)',
			'image'           => 'images/teacher-niloufar.webp',
			'experienceYears' => 13,
			'education'       => 'کارشناسی نوازندگی ساز جهانی (پیانو) از دانشگاه هنر',
			'stageRecords'    => array(
				'آکمپانیست (همنواز پیانو) در رسیتال‌های زهی و آوازی آموزشگاه موسیقی چنگ آبادان',
				'کسب لوح تقدیر بهترین مدرس پیانو نوجوانان در فستیوال آموزشگاه‌های آزاد خوزستان',
			),
			'pedagogy'        => 'ایجاد توازن میان نت‌خوانی سریع، تکنیک نرم انگشتان و لذت بردن از اجرای قطعات زیبا.',
			'courseName'      => 'پیانو کلاسیک، پاپ و هارمونی کاربردی',
		),
		array(
			'id'              => 't-ab-3',
			'name'            => 'استاد کیانوش شهبازی',
			'role'            => 'سرپرست دپارتمان سازهای زهی آرشه‌ای (آبادان و خرمشهر)',
			'specialty'       => 'ویولن کلاسیک، ویولن ایرانی و ویولنسل',
			'branch'          => 'abadan',
			'attendanceDays'  => 'دوشنبه و پنج‌شنبه (آبادان) | یکشنبه و چهارشنبه (خرمشهر)',
			'image'           => 'images/teacher-kianoush.webp',
			'experienceYears' => 19,
			'education'       => 'کارشناسی ارشد نوازندگی ویولن و رهبری آنسامبل زهی',
			'stageRecords'    => array(
				'کنسرت‌مایستر آنسامبل زهی خوزستان با بیش از ۵۰ اجرای صحنه‌ای رسمی',
				'تربیت نسل جدید نوازندگان ویولن در آبادان و خرمشهر طی دو دهه فعالیت مستمر',
			),
			'pedagogy'        => 'حساسیت بالا روی کوک دقیق (Intonation)، کیفیت کشش آرشه و ساختن بنیان تکنیکی استاندارد.',
			'courseName'      => 'ویولن کلاسیک و نئوکلاسیک',
		),
		array(
			'id'              => 't-ab-4',
			'name'            => 'استاد فرزاد بهبهانی',
			'role'            => 'استاد سازهای کوبه‌ای و ریتم (شعبه آبادان)',
			'specialty'       => 'تنبک، دف، کاخون و ریتم‌شناسی ادواری',
			'branch'          => 'abadan',
			'attendanceDays'  => 'شنبه و چهارشنبه (شعبه آبادان)',
			'image'           => 'images/teacher-farzad.webp',
			'experienceYears' => 15,
			'education'       => 'فارغ‌التحصیل نوازندگی سازهای کوبه‌ای و شاگرد ارشد مکتب بهمن رجبی',
			'stageRecords'    => array(
				'سرپرست گروه کوبه‌ای و دف‌نوازان چنگ در آبادان با اجراهای پرشور سالانه',
				'نوازنده پرکاشن و تنبک در فستیوال‌های موسیقی مقامی و تلفیقی جنوب ایران',
			),
			'pedagogy'        => 'تبدیل مفاهیم پیچیده متر و ریتم به الگوهای ملموس بدنی و شنیداری.',
			'courseName'      => 'تنبک، دف، کاخون و پرکاشن',
		),
	);
}

/**
 * Seed Courses and Teachers into WordPress Database if none exist yet
 */
function chang_seed_initial_wordpress_content() {
	$existing_courses = get_posts(
		array(
			'post_type'      => 'chang_course',
			'posts_per_page' => 1,
			'post_status'    => 'any',
		)
	);

	if ( empty( $existing_courses ) ) {
		foreach ( chang_get_default_courses_seed() as $c ) {
			$post_id = wp_insert_post(
				array(
					'post_type'    => 'chang_course',
					'post_title'   => $c['title'],
					'post_content' => $c['shortDesc'],
					'post_status'  => 'publish',
				)
			);
			if ( $post_id && ! is_wp_error( $post_id ) ) {
				update_post_meta( $post_id, '_chang_course_branch', $c['branch'] );
				update_post_meta( $post_id, '_chang_course_instrument_type', $c['instrumentType'] );
				update_post_meta( $post_id, '_chang_course_category', $c['category'] );
				update_post_meta( $post_id, '_chang_course_instructor', $c['instructorName'] );
				update_post_meta( $post_id, '_chang_course_schedule', $c['branchSchedule'] );
				update_post_meta( $post_id, '_chang_course_tuition', $c['tuitionFee'] );
				update_post_meta( $post_id, '_chang_course_sessions', $c['sessionCount'] );
				update_post_meta( $post_id, '_chang_course_age_range', $c['ageRange'] );
				update_post_meta( $post_id, '_chang_course_level', $c['level'] );
				update_post_meta( $post_id, '_chang_course_image_fallback', $c['image'] );
				update_post_meta( $post_id, '_chang_course_bullets', implode( "\n", $c['bullets'] ) );
				$syl_lines = array();
				foreach ( $c['syllabus'] as $s ) {
					$syl_lines[] = $s['title'] . ' | ' . $s['desc'];
				}
				update_post_meta( $post_id, '_chang_course_syllabus', implode( "\n", $syl_lines ) );
				if ( 'both' === $c['branch'] ) {
					wp_set_object_terms( $post_id, array( 'khorramshahr', 'abadan' ), 'chang_branch' );
				} else {
					wp_set_object_terms( $post_id, array( $c['branch'] ), 'chang_branch' );
				}
			}
		}
	}

	$existing_teachers = get_posts(
		array(
			'post_type'      => 'chang_teacher',
			'posts_per_page' => 1,
			'post_status'    => 'any',
		)
	);

	if ( empty( $existing_teachers ) ) {
		foreach ( chang_get_default_teachers_seed() as $t ) {
			$post_id = wp_insert_post(
				array(
					'post_type'    => 'chang_teacher',
					'post_title'   => $t['name'],
					'post_content' => $t['specialty'],
					'post_status'  => 'publish',
				)
			);
			if ( $post_id && ! is_wp_error( $post_id ) ) {
				update_post_meta( $post_id, '_chang_teacher_branch', $t['branch'] );
				update_post_meta( $post_id, '_chang_teacher_role', $t['role'] );
				update_post_meta( $post_id, '_chang_teacher_specialty', $t['specialty'] );
				update_post_meta( $post_id, '_chang_teacher_attendance', $t['attendanceDays'] );
				update_post_meta( $post_id, '_chang_teacher_experience', $t['experienceYears'] );
				update_post_meta( $post_id, '_chang_teacher_education', $t['education'] );
				update_post_meta( $post_id, '_chang_teacher_pedagogy', $t['pedagogy'] );
				update_post_meta( $post_id, '_chang_teacher_course_name', $t['courseName'] );
				update_post_meta( $post_id, '_chang_teacher_image_fallback', $t['image'] );
				update_post_meta( $post_id, '_chang_teacher_records', implode( "\n", $t['stageRecords'] ) );
				if ( 'both' === $t['branch'] ) {
					wp_set_object_terms( $post_id, array( 'khorramshahr', 'abadan' ), 'chang_branch' );
				} else {
					wp_set_object_terms( $post_id, array( $t['branch'] ), 'chang_branch' );
				}
			}
		}
	}

	$existing_galleries = get_posts(
		array(
			'post_type'      => 'chang_gallery',
			'posts_per_page' => 1,
			'post_status'    => 'any',
		)
	);

	if ( empty( $existing_galleries ) ) {
		$default_galleries = array(
			array(
				'title'       => 'رسیتال پیانو و زهی — سالن اصلی خرمشهر',
				'category'    => 'موسیقی کلاسیک',
				'date'        => 'پاییز ۱۴۰۳',
				'location'    => 'شعبه خرمشهر',
				'branch'      => 'khorramshahr',
				'description' => 'اجرای تکنوازی پیانو، دوئت ویولن و رسیتال هنرجویان دوره متوسطه و عالی در سالن آکوستیک خرمشهر.',
				'featured'    => '0',
				'photos'      => array(
					array( 'src' => 'images/event-piano-strings.webp', 'caption' => 'اجرای صحنه‌ای بخش پیانو و زهی — سالن اصلی خرمشهر' ),
					array( 'src' => 'images/story-archive-hall.webp', 'caption' => 'فضای سالن اصلی پیش از آغاز رسیتال فصلی' ),
					array( 'src' => 'images/course-piano.webp', 'caption' => 'آماده‌سازی و کوک پیانو برای تکنوازی هنرجویان' ),
					array( 'src' => 'images/course-violin.webp', 'caption' => 'بخش همنوازی زهی آرشه‌ای در پارت دوم کنسرت' ),
				),
			),
			array(
				'title'       => 'همنوازی تار، سنتور و کمانچه',
				'category'    => 'موسیقی دستگاهی ایران',
				'date'        => 'تابستان ۱۴۰۳',
				'location'    => 'شعبه خرمشهر',
				'branch'      => 'khorramshahr',
				'description' => 'شب موسیقی اصیل ایرانی با حضور آنسامبل سازهای زهی و مضرابی شعبه مرکزی خرمشهر.',
				'featured'    => '0',
				'photos'      => array(
					array( 'src' => 'images/event-persian-ensemble.webp', 'caption' => 'همنوازی گروه سازهای ایرانی روی صحنه خرمشهر' ),
					array( 'src' => 'images/course-tar.webp', 'caption' => 'بخش تکنوازی تار در دستگاه شور' ),
					array( 'src' => 'images/course-santoor.webp', 'caption' => 'اجرای قطعه‌ی گروهی سنتور و تنبک' ),
					array( 'src' => 'images/story-archive-manuscript.webp', 'caption' => 'پارتیتور و نت‌نویسی دست‌ساز قطعات رسیتال' ),
				),
			),
			array(
				'title'       => 'جشنواره پایان ترم ارکستر کودکان اُرف',
				'category'    => 'دپارتمان کودک',
				'date'        => 'بهار ۱۴۰۳',
				'location'    => 'شعبه آبادان و خرمشهر',
				'branch'      => 'both',
				'description' => 'اجرای شاد و گروهی هنرجویان خردسال و کودک با سازهای بلز، زیلوفون و کوبه‌ای در حضور خانواده‌ها.',
				'featured'    => '0',
				'photos'      => array(
					array( 'src' => 'images/event-kids-orff.webp', 'caption' => 'اجرای نهایی ارکستر کودکان اُرف دو شعبه' ),
					array( 'src' => 'images/course-orff.webp', 'caption' => 'کارگاه ریتم‌خوانی و تمرین گروهی پیش از اجرا' ),
					array( 'src' => 'images/story-archive-ensemble.webp', 'caption' => 'قاب پایانی جشنواره به همراه اساتید دپارتمان کودک' ),
				),
			),
			array(
				'title'       => 'کنسرت کوارتت گیتار فلامنکو و کلاسیک',
				'category'    => 'دپارتمان گیتار',
				'date'        => 'زمستان ۱۴۰۲',
				'location'    => 'شعبه آبادان',
				'branch'      => 'abadan',
				'description' => 'اجرای قطعات کلاسیک و فلامنکو توسط هنرجویان برتر دپارتمان گیتار و کوبه‌ای شعبه آبادان.',
				'featured'    => '0',
				'photos'      => array(
					array( 'src' => 'images/event-guitar-quartet.webp', 'caption' => 'کوارتت گیتار شعبه آبادان در پارت اصلی کنسرت' ),
					array( 'src' => 'images/course-guitar.webp', 'caption' => 'بخش تکنوازی گیتار کلاسیک و فلامنکو' ),
					array( 'src' => 'images/course-percussion.webp', 'caption' => 'همراهی سازهای کوبه‌ای در رپرتوار فلامنکو' ),
				),
			),
		);

		foreach ( $default_galleries as $order => $g ) {
			$post_id = wp_insert_post(
				array(
					'post_type'    => 'chang_gallery',
					'post_title'   => $g['title'],
					'post_excerpt' => $g['description'],
					'post_content' => $g['description'],
					'post_status'  => 'publish',
					'menu_order'   => $order,
				)
			);
			if ( $post_id && ! is_wp_error( $post_id ) ) {
				update_post_meta( $post_id, '_chang_gallery_branch', $g['branch'] );
				update_post_meta( $post_id, '_chang_gallery_category', $g['category'] );
				update_post_meta( $post_id, '_chang_gallery_date', $g['date'] );
				update_post_meta( $post_id, '_chang_gallery_location', $g['location'] );
				update_post_meta( $post_id, '_chang_gallery_featured', $g['featured'] );
				update_post_meta( $post_id, '_chang_gallery_photos', wp_json_encode( $g['photos'] ) );
				if ( 'both' === $g['branch'] ) {
					wp_set_object_terms( $post_id, array( 'khorramshahr', 'abadan' ), 'chang_branch' );
				} else {
					wp_set_object_terms( $post_id, array( $g['branch'] ), 'chang_branch' );
				}
			}
		}
	}
	update_option( 'chang_seeder_version', '4.0' );
}
add_action( 'after_switch_theme', 'chang_seed_initial_wordpress_content' );

/**
 * Safely migrate existing WordPress sites that already had the theme activated:
 * - Upgrades old /images/course-*.jpg fallback meta to images/course-*.webp
 * - Seeds missing chang_gallery albums if none exist yet
 */
function chang_maybe_run_seeder_migration() {
	if ( '4.0' === get_option( 'chang_seeder_version' ) ) {
		return;
	}
	$courses = get_posts(
		array(
			'post_type'      => 'chang_course',
			'posts_per_page' => -1,
			'post_status'    => 'any',
		)
	);
	foreach ( $courses as $c ) {
		$old_img = (string) get_post_meta( $c->ID, '_chang_course_image_fallback', true );
		if ( $old_img && ( 0 === strpos( $old_img, '/' ) || preg_match( '/\.jpg$/i', $old_img ) ) ) {
			$fixed = ltrim( preg_replace( '/\.jpg$/i', '.webp', $old_img ), '/' );
			update_post_meta( $c->ID, '_chang_course_image_fallback', $fixed );
		}
	}
	chang_seed_initial_wordpress_content();
}
add_action( 'admin_init', 'chang_maybe_run_seeder_migration' );
