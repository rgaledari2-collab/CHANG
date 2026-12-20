<?php
/**
 * Chang Music Academy — Native Elementor Widgets & Theme Locations
 *
 * Registers:
 * - Elementor widget category: chang-music-academy (ویجت‌های اختصاصی چنگ)
 * - 8 Editable drag-and-drop Elementor widgets:
 *   1. Chang_Hero_Branch_Widget      (هیرو و انتخابگر شعبه آبادان / خرمشهر)
 *   2. Chang_Courses_Widget          (سازها و دوره‌ها به تفکیک شعبه)
 *   3. Chang_Teachers_Widget         (اساتید به تفکیک شعبه)
 *   4. Chang_Gateway_Widget          (درگاه پرداخت شهریه و بیعانه)
 *   5. Chang_Story_Timeline_Widget   (پیشینه و خط زمانی آموزشگاه)
 *   6. Chang_Stats_Widget            (شمارنده‌های آماری رسمی)
 *   7. Chang_Events_Gallery_Widget   (کنسرت‌ها و گالری اجراها)
 *   8. Chang_Contact_Form_Widget     (فرم مشاوره و تعیین سطح)
 * - Elementor Theme Locations (header, footer, single, archive)
 *
 * Safely skipped when Elementor is not active.
 *
 * @package ChangMusicAcademy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register Elementor Theme Builder Locations (Elementor Pro compatible)
 */
function chang_register_elementor_locations( $elementor_theme_manager ) {
	$elementor_theme_manager->register_all_core_location();
}
add_action( 'elementor/theme/register_locations', 'chang_register_elementor_locations' );

/**
 * Register custom widget category in Elementor editor panel
 */
function chang_register_elementor_category( $elements_manager ) {
	$elements_manager->add_category(
		'chang-music-academy',
		array(
			'title' => 'آموزشگاه موسیقی چنگ (۲ شعبه)',
			'icon'  => 'fa fa-music',
		)
	);
}
add_action( 'elementor/elements/categories_registered', 'chang_register_elementor_category' );

/**
 * Load & register all custom Chang Elementor widgets
 */
function chang_register_elementor_widgets( $widgets_manager ) {
	if ( ! class_exists( '\Elementor\Widget_Base' ) || ! class_exists( '\Elementor\Controls_Manager' ) ) {
		return;
	}

	/**
	 * 1. Hero & Branch Switcher Widget
	 */
	class Chang_Hero_Branch_Widget extends \Elementor\Widget_Base {
		public function get_name() {
			return 'chang_hero_branch';
		}
		public function get_title() {
			return 'هیرو و انتخابگر شعبه (چنگ)';
		}
		public function get_icon() {
			return 'eicon-banner';
		}
		public function get_categories() {
			return array( 'chang-music-academy' );
		}
		protected function register_controls() {
			$this->start_controls_section(
				'section_content',
				array( 'label' => 'محتوای هیرو و دکمه‌ها' )
			);
			$this->add_control(
				'top_badge',
				array(
					'label'   => 'متن بالای تیتر',
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => get_theme_mod( 'chang_hero_top_badge', 'تأسیس ۱۳۸۵ • خرمشهر و آبادان' ),
				)
			);
			$this->add_control(
				'main_title',
				array(
					'label'   => 'تیتر اصلی',
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => get_theme_mod( 'chang_hero_main_title', 'آموزشگاه موسیقی چنگ' ),
				)
			);
			$this->add_control(
				'default_branch',
				array(
					'label'   => 'شعبه پیش‌فرض',
					'type'    => \Elementor\Controls_Manager::SELECT,
					'default' => 'abadan',
					'options' => array(
						'abadan'       => 'شعبه آبادان',
						'khorramshahr' => 'شعبه خرمشهر',
					),
				)
			);
			$this->add_control(
				'gateway_label',
				array(
					'label'   => 'عنوان دکمه پرداخت',
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'پرداخت آنلاین شهریه',
				)
			);
			$this->add_control(
				'gateway_url',
				array(
					'label'   => 'لینک پرداخت',
					'type'    => \Elementor\Controls_Manager::URL,
					'default' => array( 'url' => '#gateway' ),
				)
			);
			$this->end_controls_section();
		}
		protected function render() {
			$settings = $this->get_settings_for_display();
			$payload  = chang_get_full_site_payload();
			$active   = ( 'khorramshahr' === ( $settings['default_branch'] ?? 'abadan' ) ) ? 'khorramshahr' : 'abadan';
			$gw_url   = ! empty( $settings['gateway_url']['url'] ) ? $settings['gateway_url']['url'] : '#gateway';
			?>
			<section class="chang-el-hero" dir="rtl" data-default-branch="<?php echo esc_attr( $active ); ?>" style="background:#FCFCFB;border:1px solid #ECEBE8;border-radius:24px;padding:40px 28px;text-align:center;">
				<p style="font-size:12px;font-weight:700;color:#BF1C2C;margin:0 0 10px;"><?php echo esc_html( $settings['top_badge'] ); ?></p>
				<h1 style="font-size:clamp(28px,4vw,48px);font-weight:900;color:#141414;margin:0 0 24px;"><?php echo esc_html( $settings['main_title'] ); ?></h1>
				<div style="display:inline-flex;gap:8px;padding:6px;border:1px solid #ECEBE8;border-radius:16px;background:#fff;margin-bottom:24px;">
					<button type="button" onclick="window.location.hash='#courses';localStorage.setItem('chang_active_branch','abadan');" style="padding:10px 20px;border-radius:12px;border:0;font-weight:800;cursor:pointer;<?php echo ( 'abadan' === $active ) ? 'background:#BF1C2C;color:#fff;' : 'background:transparent;color:#141414;'; ?>">
						<?php echo esc_html( $payload['branches']['abadan']['name'] ); ?>
					</button>
					<button type="button" onclick="window.location.hash='#courses';localStorage.setItem('chang_active_branch','khorramshahr');" style="padding:10px 20px;border-radius:12px;border:0;font-weight:800;cursor:pointer;<?php echo ( 'khorramshahr' === $active ) ? 'background:#BF1C2C;color:#fff;' : 'background:transparent;color:#141414;'; ?>">
						<?php echo esc_html( $payload['branches']['khorramshahr']['name'] ); ?>
					</button>
				</div>
				<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;max-width:720px;margin:0 auto;">
					<a href="#courses" style="padding:18px;border:1px solid #ECEBE8;border-radius:16px;background:#fff;color:#141414;text-decoration:none;font-weight:800;">سازها و دوره‌ها (دو شعبه)</a>
					<a href="#teachers" style="padding:18px;border:1px solid #ECEBE8;border-radius:16px;background:#fff;color:#141414;text-decoration:none;font-weight:800;">اساتید (دو شعبه)</a>
					<a href="<?php echo esc_url( $gw_url ); ?>" style="padding:18px;border:2px solid #BF1C2C;border-radius:16px;background:#BF1C2C;color:#fff;text-decoration:none;font-weight:800;"><?php echo esc_html( $settings['gateway_label'] ); ?></a>
				</div>
			</section>
			<?php
		}
	}

	/**
	 * 2. Courses by Branch Widget
	 */
	class Chang_Courses_Widget extends \Elementor\Widget_Base {
		public function get_name() {
			return 'chang_courses_by_branch';
		}
		public function get_title() {
			return 'سازها و دوره‌ها به تفکیک شعبه';
		}
		public function get_icon() {
			return 'eicon-posts-grid';
		}
		public function get_categories() {
			return array( 'chang-music-academy' );
		}
		protected function register_controls() {
			$this->start_controls_section(
				'section_query',
				array( 'label' => 'فیلتر شعبه و نمایش' )
			);
			$this->add_control(
				'title',
				array(
					'label'   => 'عنوان بخش',
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'سازها و دوره‌های آموزشی',
				)
			);
			$this->add_control(
				'branch_filter',
				array(
					'label'   => 'نمایش دوره‌های شعبه',
					'type'    => \Elementor\Controls_Manager::SELECT,
					'default' => 'all',
					'options' => array(
						'all'          => 'هر دو شعبه (همه)',
						'abadan'       => 'فقط شعبه آبادان',
						'khorramshahr' => 'فقط شعبه خرمشهر',
					),
				)
			);
			$this->add_control(
				'columns',
				array(
					'label'   => 'تعداد ستون',
					'type'    => \Elementor\Controls_Manager::SELECT,
					'default' => '3',
					'options' => array(
						'2' => '۲ ستون',
						'3' => '۳ ستون',
						'4' => '۴ ستون',
					),
				)
			);
			$this->end_controls_section();
		}
		protected function render() {
			$settings = $this->get_settings_for_display();
			$branch   = ( 'all' === $settings['branch_filter'] ) ? '' : $settings['branch_filter'];
			$courses  = chang_filter_items_by_branch( chang_get_courses_from_wp(), $branch );
			$cols     = max( 1, min( 4, (int) ( $settings['columns'] ?? 3 ) ) );
			?>
			<section dir="rtl" style="padding:24px 0;">
				<h2 style="font-size:26px;font-weight:900;color:#141414;margin:0 0 20px;"><?php echo esc_html( $settings['title'] ); ?></h2>
				<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(100%/<?php echo esc_attr( $cols ); ?> - 16px),1fr));gap:16px;">
					<?php foreach ( $courses as $course ) : ?>
						<article style="background:#fff;border:1px solid #ECEBE8;border-radius:18px;padding:18px;text-align:right;">
							<div style="font-size:11px;font-weight:700;color:#BF1C2C;margin-bottom:6px;">
								<?php echo esc_html( ( 'abadan' === ( $course['branch'] ?? '' ) ) ? 'شعبه آبادان' : ( ( 'both' === ( $course['branch'] ?? '' ) ) ? 'هر دو شعبه' : 'شعبه خرمشهر' ) ); ?>
							</div>
							<h3 style="font-size:18px;font-weight:800;margin:0 0 8px;color:#141414;"><?php echo esc_html( $course['title'] ); ?></h3>
							<p style="font-size:13px;color:#525250;margin:0 0 12px;line-height:1.7;"><?php echo esc_html( $course['shortDesc'] ?? '' ); ?></p>
							<div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #ECEBE8;padding-top:10px;font-size:12px;">
								<span><?php echo esc_html( $course['branchSchedule'] ?? '' ); ?></span>
								<strong style="color:#BF1C2C;"><?php echo esc_html( number_format_i18n( (int) ( $course['tuitionFee'] ?? 0 ) ) ); ?> تومان</strong>
							</div>
						</article>
					<?php endforeach; ?>
				</div>
			</section>
			<?php
		}
	}

	/**
	 * 3. Teachers by Branch Widget
	 */
	class Chang_Teachers_Widget extends \Elementor\Widget_Base {
		public function get_name() {
			return 'chang_teachers_by_branch';
		}
		public function get_title() {
			return 'اساتید به تفکیک شعبه';
		}
		public function get_icon() {
			return 'eicon-person';
		}
		public function get_categories() {
			return array( 'chang-music-academy' );
		}
		protected function register_controls() {
			$this->start_controls_section(
				'section_teachers',
				array( 'label' => 'فیلتر اساتید' )
			);
			$this->add_control(
				'title',
				array(
					'label'   => 'عنوان بخش',
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'اساتید و هیئت علمی چنگ',
				)
			);
			$this->add_control(
				'branch_filter',
				array(
					'label'   => 'شعبه اساتید',
					'type'    => \Elementor\Controls_Manager::SELECT,
					'default' => 'all',
					'options' => array(
						'all'          => 'هر دو شعبه (همه)',
						'abadan'       => 'فقط شعبه آبادان',
						'khorramshahr' => 'فقط شعبه خرمشهر',
					),
				)
			);
			$this->end_controls_section();
		}
		protected function render() {
			$settings = $this->get_settings_for_display();
			$branch   = ( 'all' === $settings['branch_filter'] ) ? '' : $settings['branch_filter'];
			$teachers = chang_filter_items_by_branch( chang_get_teachers_from_wp(), $branch );
			$indices  = array( '۰۱', '۰۲', '۰۳', '۰۴', '۰۵', '۰۶', '۰۷', '۰۸', '۰۹', '۱۰' );
			?>
			<section dir="rtl" style="padding:36px 0;background:#FCFCFB;color:#141414;text-align:right;">
				<header style="padding-bottom:20px;margin-bottom:28px;border-bottom:1px solid #ECEBE8;">
					<div style="font-size:12px;font-weight:700;color:#BF1C2C;margin-bottom:8px;">۰۲ · کادر آموزشی</div>
					<h2 style="font-size:28px;font-weight:900;color:#141414;margin:0;line-height:1.3;"><?php echo esc_html( $settings['title'] ); ?></h2>
				</header>
				<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(235px,1fr));gap:28px 24px;">
					<?php foreach ( $teachers as $idx => $t ) : ?>
						<?php $branch_lbl = ( 'abadan' === ( $t['branch'] ?? '' ) ) ? 'شعبه آبادان' : ( ( 'both' === ( $t['branch'] ?? '' ) ) ? 'خرمشهر و آبادان' : 'شعبه خرمشهر' ); ?>
						<article style="text-align:right;display:flex;flex-direction:column;justify-content:space-between;">
							<div>
								<?php if ( ! empty( $t['image'] ) ) : ?>
									<div style="background:#fff;border:1px solid #ECEBE8;padding:8px;margin-bottom:14px;">
										<img src="<?php echo esc_url( $t['image'] ); ?>" alt="<?php echo esc_attr( $t['name'] ); ?>" style="width:100%;aspect-ratio:3/4;object-fit:cover;object-position:top;display:block;" loading="lazy" />
									</div>
								<?php endif; ?>
								<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;margin-bottom:6px;gap:8px;">
									<span style="color:#9A7A3A;"><?php echo esc_html( $branch_lbl ); ?></span>
									<span style="color:#525250;">استاد <?php echo esc_html( $indices[ $idx ] ?? ( $idx + 1 ) ); ?></span>
								</div>
								<h3 style="font-size:18px;font-weight:900;margin:0 0 4px;color:#141414;line-height:1.4;"><?php echo esc_html( $t['name'] ); ?></h3>
								<p style="font-size:12px;font-weight:700;color:#BF1C2C;margin:0 0 8px;"><?php echo esc_html( $t['role'] ?? '' ); ?></p>
								<p style="font-size:12.5px;color:#525250;margin:0;line-height:1.75;"><?php echo esc_html( $t['attendanceDays'] ?? '' ); ?></p>
							</div>
							<div style="margin-top:14px;padding-top:10px;border-top:1px solid #ECEBE8;font-size:12px;font-weight:700;color:#141414;">
								مشاهده رزومه و هماهنگی ←
							</div>
						</article>
					<?php endforeach; ?>
				</div>
			</section>
			<?php
		}
	}

	/**
	 * 4. Payment Gateway Widget
	 */
	class Chang_Gateway_Widget extends \Elementor\Widget_Base {
		public function get_name() {
			return 'chang_payment_gateway';
		}
		public function get_title() {
			return 'پرداخت آنلاین شهریه و بیعانه';
		}
		public function get_icon() {
			return 'eicon-price-table';
		}
		public function get_categories() {
			return array( 'chang-music-academy' );
		}
		protected function register_controls() {
			$this->start_controls_section(
				'section_gateway',
				array( 'label' => 'تنظیمات پرداخت آنلاین' )
			);
			$this->add_control(
				'title',
				array(
					'label'   => 'عنوان بخش پرداخت',
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'پرداخت آنلاین شهریه و تعیین سطح',
				)
			);
			$this->add_control(
				'deposit_label',
				array(
					'label'   => 'عنوان بیعانه تعیین سطح',
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'بیعانه رزرو جلسه تعیین سطح',
				)
			);
			$this->add_control(
				'button_url',
				array(
					'label'   => 'آدرس صفحه پرداخت بانکی',
					'type'    => \Elementor\Controls_Manager::URL,
					'default' => array( 'url' => '#gateway' ),
				)
			);
			$this->end_controls_section();
		}
		protected function render() {
			$settings = $this->get_settings_for_display();
			$payload  = chang_get_full_site_payload();
			$deposit  = (int) ( $payload['pricing']['placementDeposit'] ?? 150000 );
			$tuition  = (int) ( $payload['pricing']['regularTuition'] ?? 2450000 );
			$url      = ! empty( $settings['button_url']['url'] ) ? $settings['button_url']['url'] : '#gateway';
			?>
			<section dir="rtl" style="background:#fff;border:1px solid #ECEBE8;border-radius:20px;padding:28px;text-align:right;">
				<h2 style="font-size:24px;font-weight:900;color:#141414;margin:0 0 16px;"><?php echo esc_html( $settings['title'] ); ?></h2>
				<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-bottom:18px;">
					<div style="padding:16px;border:1px solid #ECEBE8;border-radius:14px;background:#FCFCFB;">
						<div style="font-size:13px;font-weight:700;color:#525250;"><?php echo esc_html( $settings['deposit_label'] ); ?></div>
						<div style="font-size:22px;font-weight:900;color:#BF1C2C;margin-top:4px;"><?php echo esc_html( number_format_i18n( $deposit ) ); ?> تومان</div>
					</div>
					<div style="padding:16px;border:1px solid #ECEBE8;border-radius:14px;background:#FCFCFB;">
						<div style="font-size:13px;font-weight:700;color:#525250;">شهریه پایه ترم آموزشی</div>
						<div style="font-size:22px;font-weight:900;color:#141414;margin-top:4px;"><?php echo esc_html( number_format_i18n( $tuition ) ); ?> تومان</div>
					</div>
				</div>
				<a href="<?php echo esc_url( $url ); ?>" style="display:inline-block;padding:12px 24px;background:#BF1C2C;color:#fff;border-radius:12px;text-decoration:none;font-weight:800;">ادامه و پرداخت آنلاین شاپرک</a>
			</section>
			<?php
		}
	}

	/**
	 * 5. Story & Timeline Widget
	 */
	class Chang_Story_Timeline_Widget extends \Elementor\Widget_Base {
		public function get_name() {
			return 'chang_story_timeline';
		}
		public function get_title() {
			return 'پیشینه و خط زمانی (چنگ)';
		}
		public function get_icon() {
			return 'eicon-time-line';
		}
		public function get_categories() {
			return array( 'chang-music-academy' );
		}
		protected function register_controls() {
			$this->start_controls_section(
				'section_story',
				array( 'label' => 'تنظیمات پیشینه' )
			);
			$this->add_control(
				'heading',
				array(
					'label'   => 'تیتر بخش',
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'میراث شنیداری خرمشهر و آبادان',
				)
			);
			$this->end_controls_section();
		}
		protected function render() {
			$settings = $this->get_settings_for_display();
			$payload  = chang_get_full_site_payload();
			$timeline = $payload['storyCMS']['timeline'] ?? array();
			$indices  = array( '۰۱', '۰۲', '۰۳', '۰۴', '۰۵', '۰۶' );
			?>
			<section dir="rtl" style="padding:36px 0;background:#FCFCFB;color:#141414;text-align:right;">
				<header style="padding-bottom:20px;margin-bottom:28px;border-bottom:1px solid #ECEBE8;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;">
					<div>
						<div style="font-size:12px;font-weight:700;color:#BF1C2C;margin-bottom:8px;">۰۳ · پیشینه و آرشیو</div>
						<h2 style="font-size:28px;font-weight:900;color:#141414;margin:0;line-height:1.3;"><?php echo esc_html( $settings['heading'] ); ?></h2>
					</div>
					<div dir="ltr" style="font-size:24px;font-weight:900;color:#141414;">
						۱۳۸۵ <span style="display:inline-block;width:28px;height:1px;background:#C29B53;vertical-align:middle;margin:0 6px;"></span> <span style="color:#BF1C2C;">۱۴۰۴</span>
					</div>
				</header>
				<ol style="list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:28px;">
					<?php foreach ( $timeline as $idx => $step ) : ?>
						<?php $accent = ( 0 === $idx % 2 ) ? '#BF1C2C' : '#C29B53'; ?>
						<li style="border-top:1px solid #ECEBE8;padding-top:18px;position:relative;">
							<span style="display:block;position:absolute;top:-1px;right:0;width:40px;height:2px;background:<?php echo esc_attr( $accent ); ?>;"></span>
							<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px;">
								<span style="font-size:28px;font-weight:900;color:#141414;line-height:1;"><?php echo esc_html( $step['year'] ); ?></span>
								<span style="font-size:11px;font-weight:700;color:#525250;">فصل <?php echo esc_html( $indices[ $idx ] ?? ( $idx + 1 ) ); ?></span>
							</div>
							<h3 style="font-size:16px;font-weight:800;margin:0 0 6px;line-height:1.5;color:#141414;"><?php echo esc_html( $step['title'] ); ?></h3>
							<p style="font-size:13px;color:#525250;margin:0;line-height:1.8;"><?php echo esc_html( $step['desc'] ); ?></p>
						</li>
					<?php endforeach; ?>
				</ol>
			</section>
			<?php
		}
	}

	/**
	 * 6. Stats Counter Widget
	 */
	class Chang_Stats_Widget extends \Elementor\Widget_Base {
		public function get_name() {
			return 'chang_stats_grid';
		}
		public function get_title() {
			return 'شمارنده‌های آماری رسمی';
		}
		public function get_icon() {
			return 'eicon-counter';
		}
		public function get_categories() {
			return array( 'chang-music-academy' );
		}
		protected function register_controls() {
			$this->start_controls_section(
				'section_stats',
				array( 'label' => 'تنظیمات آمار' )
			);
			$this->add_control(
				'heading',
				array(
					'label'   => 'عنوان بخش',
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'آمار و شاخص‌های آکادمی موسیقی چنگ',
				)
			);
			$this->end_controls_section();
		}
		protected function render() {
			$settings = $this->get_settings_for_display();
			$payload  = chang_get_full_site_payload();
			$items    = $payload['statsCMS']['items'] ?? array();
			$indices  = array( '۰۱', '۰۲', '۰۳', '۰۴', '۰۵', '۰۶' );
			?>
			<section dir="rtl" style="padding:36px 0;background:#FCFCFB;color:#141414;text-align:right;">
				<header style="padding-bottom:20px;margin-bottom:28px;border-bottom:1px solid #ECEBE8;">
					<div style="font-size:12px;font-weight:700;color:#BF1C2C;margin-bottom:8px;">۰۴ · کارنامه رسمی</div>
					<h2 style="font-size:28px;font-weight:900;color:#141414;margin:0;line-height:1.3;"><?php echo esc_html( $settings['heading'] ); ?></h2>
				</header>
				<ol style="list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:28px;">
					<?php foreach ( $items as $idx => $item ) : ?>
						<?php $accent = ( 0 === $idx % 2 ) ? '#BF1C2C' : '#C29B53'; ?>
						<li style="border-top:1px solid #ECEBE8;padding-top:18px;position:relative;">
							<span style="display:block;position:absolute;top:-1px;right:0;width:48px;height:2px;background:<?php echo esc_attr( $accent ); ?>;"></span>
							<div style="font-size:11px;font-weight:700;color:<?php echo esc_attr( $accent ); ?>;margin-bottom:12px;">شاخص <?php echo esc_html( $indices[ $idx ] ?? ( $idx + 1 ) ); ?></div>
							<div style="font-size:40px;font-weight:900;color:#141414;line-height:1;"><?php echo esc_html( number_format_i18n( (int) $item['target'] ) ); ?><span style="font-size:20px;color:<?php echo esc_attr( $accent ); ?>;margin-right:4px;"><?php echo esc_html( $item['suffix'] ); ?></span></div>
							<div style="font-size:16px;font-weight:800;color:#141414;margin-top:12px;"><?php echo esc_html( $item['label'] ); ?></div>
							<div style="font-size:13px;color:#525250;margin-top:6px;line-height:1.75;"><?php echo esc_html( $item['subtext'] ); ?></div>
						</li>
					<?php endforeach; ?>
				</ol>
			</section>
			<?php
		}
	}

	/**
	 * 7. Events & Gallery Widget
	 */
	class Chang_Events_Gallery_Widget extends \Elementor\Widget_Base {
		public function get_name() {
			return 'chang_events_gallery';
		}
		public function get_title() {
			return 'کنسرت‌ها و گالری اجراها';
		}
		public function get_icon() {
			return 'eicon-gallery-grid';
		}
		public function get_categories() {
			return array( 'chang-music-academy' );
		}
		protected function register_controls() {
			$this->start_controls_section(
				'section_events',
				array( 'label' => 'فیلتر گالری اجراها' )
			);
			$this->add_control(
				'heading',
				array(
					'label'   => 'عنوان بخش',
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'آلبوم تصویری اجراها و رسیتال‌ها',
				)
			);
			$this->end_controls_section();
		}
		protected function render() {
			$settings = $this->get_settings_for_display();
			$items    = chang_get_gallery_from_wp();
			$indices  = array( '۰۱', '۰۲', '۰۳', '۰۴', '۰۵', '۰۶' );
			?>
			<section dir="rtl" style="padding:36px 0;background:#FCFCFB;color:#141414;text-align:right;">
				<header style="padding-bottom:20px;margin-bottom:28px;border-bottom:1px solid #ECEBE8;">
					<div style="font-size:12px;font-weight:700;color:#BF1C2C;margin-bottom:8px;">۰۵ · صحنه و اجراها</div>
					<h2 style="font-size:28px;font-weight:900;color:#141414;margin:0;line-height:1.3;"><?php echo esc_html( $settings['heading'] ); ?></h2>
				</header>
				<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:28px 22px;">
					<?php foreach ( $items as $idx => $item ) : ?>
						<figure style="margin:0;">
							<div style="background:#fff;border:1px solid #ECEBE8;padding:8px;">
								<img src="<?php echo esc_url( $item['image'] ); ?>" alt="<?php echo esc_attr( $item['title'] ); ?>" style="width:100%;aspect-ratio:16/10;object-fit:cover;display:block;" loading="lazy" />
							</div>
							<figcaption style="margin-top:10px;padding-bottom:10px;border-bottom:1px solid #ECEBE8;">
								<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;margin-bottom:4px;">
									<span style="color:#525250;"><?php echo esc_html( $item['location'] ); ?></span>
									<span style="color:#9A7A3A;">لوح <?php echo esc_html( $indices[ $idx ] ?? ( $idx + 1 ) ); ?> · <?php echo esc_html( $item['date'] ); ?></span>
								</div>
								<div style="font-size:15px;font-weight:800;color:#141414;line-height:1.45;"><?php echo esc_html( $item['title'] ); ?></div>
							</figcaption>
						</figure>
					<?php endforeach; ?>
				</div>
			</section>
			<?php
		}
	}

	/**
	 * 8. Contact & Placement Form Widget
	 */
	class Chang_Contact_Form_Widget extends \Elementor\Widget_Base {
		public function get_name() {
			return 'chang_contact_form';
		}
		public function get_title() {
			return 'فرم مشاوره و تعیین سطح (۲ شعبه)';
		}
		public function get_icon() {
			return 'eicon-form-horizontal';
		}
		public function get_categories() {
			return array( 'chang-music-academy' );
		}
		protected function register_controls() {
			$this->start_controls_section(
				'section_form',
				array( 'label' => 'تنظیمات فرم' )
			);
			$this->add_control(
				'heading',
				array(
					'label'   => 'تیتر فرم',
					'type'    => \Elementor\Controls_Manager::TEXT,
					'default' => 'رزرو جلسه مشاوره و تعیین سطح',
				)
			);
			$this->add_control(
				'default_branch',
				array(
					'label'   => 'شعبه پیش‌فرض',
					'type'    => \Elementor\Controls_Manager::SELECT,
					'default' => 'abadan',
					'options' => array(
						'abadan'       => 'شعبه آبادان',
						'khorramshahr' => 'شعبه خرمشهر',
					),
				)
			);
			$this->end_controls_section();
		}
		protected function render() {
			$settings = $this->get_settings_for_display();
			$rest_url = esc_url( rest_url( 'chang/v1/leads' ) );
			$uid      = esc_attr( $this->get_id() );
			$default  = esc_attr( $settings['default_branch'] ?? 'abadan' );
			?>
			<section dir="rtl" style="background:#fff;border:1px solid #ECEBE8;border-radius:20px;padding:24px;text-align:right;">
				<h2 style="font-size:22px;font-weight:900;color:#141414;margin:0 0 16px;"><?php echo esc_html( $settings['heading'] ); ?></h2>
				<form id="chang-el-form-<?php echo $uid; ?>" style="display:grid;gap:12px;">
					<input name="fullName" required placeholder="نام و نام‌خانوادگی هنرجو" style="padding:12px;border:1px solid #ECEBE8;border-radius:10px;width:100%;" />
					<input name="phone" required placeholder="شماره موبایل (مثال: ۰۹۳۵۹۳۵۲۷۳۸)" style="padding:12px;border:1px solid #ECEBE8;border-radius:10px;width:100%;" />
					<select name="preferredBranch" style="padding:12px;border:1px solid #ECEBE8;border-radius:10px;width:100%;">
						<option value="abadan" <?php selected( $default, 'abadan' ); ?>>شعبه آبادان</option>
						<option value="khorramshahr" <?php selected( $default, 'khorramshahr' ); ?>>شعبه خرمشهر</option>
					</select>
					<textarea name="message" rows="2" placeholder="ساز مورد نظر یا توضیحات تکمیلی" style="padding:12px;border:1px solid #ECEBE8;border-radius:10px;width:100%;"></textarea>
					<button type="submit" style="padding:12px 20px;background:#BF1C2C;color:#fff;border:0;border-radius:10px;font-weight:800;cursor:pointer;">ثبت درخواست مشاوره</button>
					<p id="chang-el-status-<?php echo $uid; ?>" style="font-size:13px;font-weight:700;margin:0;color:#BF1C2C;"></p>
				</form>
				<script>
					(function(){
						var form = document.getElementById('chang-el-form-<?php echo $uid; ?>');
						var status = document.getElementById('chang-el-status-<?php echo $uid; ?>');
						if (!form) return;
						form.addEventListener('submit', function(e){
							e.preventDefault();
							var data = {
								fullName: form.fullName.value,
								phone: form.phone.value,
								preferredBranch: form.preferredBranch.value,
								message: form.message.value
							};
							fetch('<?php echo $rest_url; ?>', {
								method: 'POST',
								headers: { 'Content-Type': 'application/json' },
								body: JSON.stringify(data)
							}).then(function(r){ return r.json(); }).then(function(res){
								if (res && res.success) {
									status.textContent = 'درخواست شما با موفقیت ثبت شد.';
									form.reset();
								} else {
									status.textContent = 'خطا در ثبت اطلاعات. لطفاً دوباره تلاش کنید.';
								}
							}).catch(function(){
								status.textContent = 'ارتباط با سرور برقرار نشد.';
							});
						});
					})();
				</script>
			</section>
			<?php
		}
	}

	$widgets_manager->register( new Chang_Hero_Branch_Widget() );
	$widgets_manager->register( new Chang_Courses_Widget() );
	$widgets_manager->register( new Chang_Teachers_Widget() );
	$widgets_manager->register( new Chang_Gateway_Widget() );
	$widgets_manager->register( new Chang_Story_Timeline_Widget() );
	$widgets_manager->register( new Chang_Stats_Widget() );
	$widgets_manager->register( new Chang_Events_Gallery_Widget() );
	$widgets_manager->register( new Chang_Contact_Form_Widget() );
}
add_action( 'elementor/widgets/register', 'chang_register_elementor_widgets' );
