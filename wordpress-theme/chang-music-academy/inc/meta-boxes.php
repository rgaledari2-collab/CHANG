<?php
/**
 * Custom Meta Boxes & Admin Columns for Courses, Teachers, Gallery & Leads
 *
 * @package ChangMusicAcademy
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register Meta Boxes in WordPress Post Editor
 */
function chang_register_meta_boxes() {
	add_meta_box(
		'chang_course_details',
		'مشخصات کامل دوره آموزشی و شعبه (خرمشهر / آبادان)',
		'chang_render_course_meta_box',
		'chang_course',
		'normal',
		'high'
	);

	add_meta_box(
		'chang_teacher_details',
		'مشخصات کامل استاد، شعبه فعالیت و رزومه هنری',
		'chang_render_teacher_meta_box',
		'chang_teacher',
		'normal',
		'high'
	);

	add_meta_box(
		'chang_gallery_details',
		'جزئیات تصویر گالری اجراها و کنسرت‌ها',
		'chang_render_gallery_meta_box',
		'chang_gallery',
		'normal',
		'high'
	);

	add_meta_box(
		'chang_lead_details',
		'اطلاعات ثبت‌نام / درخواست مشاوره و تعیین سطح هنرجو',
		'chang_render_lead_meta_box',
		'chang_lead',
		'normal',
		'high'
	);
}
add_action( 'add_meta_boxes', 'chang_register_meta_boxes' );

/**
 * 1. Render Course Meta Box
 */
function chang_render_course_meta_box( $post ) {
	wp_nonce_field( 'chang_save_course_meta', 'chang_course_meta_nonce' );

	$branch          = get_post_meta( $post->ID, '_chang_course_branch', true ) ?: 'khorramshahr';
	$instrument_type = get_post_meta( $post->ID, '_chang_course_instrument_type', true ) ?: 'keyboard';
	$category        = get_post_meta( $post->ID, '_chang_course_category', true ) ?: 'سازهای تخصصی';
	$instructor      = get_post_meta( $post->ID, '_chang_course_instructor', true );
	$schedule        = get_post_meta( $post->ID, '_chang_course_schedule', true );
	$tuition         = get_post_meta( $post->ID, '_chang_course_tuition', true ) ?: 2450000;
	$sessions        = get_post_meta( $post->ID, '_chang_course_sessions', true ) ?: 10;
	$age_range       = get_post_meta( $post->ID, '_chang_course_age_range', true ) ?: '۸ سال به بالا';
	$level           = get_post_meta( $post->ID, '_chang_course_level', true ) ?: 'مقدماتی تا عالی';
	$bullets         = get_post_meta( $post->ID, '_chang_course_bullets', true );
	$syllabus        = get_post_meta( $post->ID, '_chang_course_syllabus', true );
	?>
	<style>
		.chang-meta-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px; direction: rtl; text-align: right; font-family: Tahoma, sans-serif; }
		.chang-meta-field { margin-bottom: 14px; }
		.chang-meta-field label { display: block; font-weight: bold; margin-bottom: 6px; color: #141414; }
		.chang-meta-field input, .chang-meta-field select, .chang-meta-field textarea { width: 100%; padding: 8px 10px; border: 1px solid #ccc; border-radius: 8px; }
		.chang-meta-hint { font-size: 11px; color: #666; margin-top: 4px; }
	</style>
	<div class="chang-meta-grid">
		<div class="chang-meta-field">
			<label for="chang_course_branch">انتخاب شعبه ارائه‌دهنده دوره *</label>
			<select id="chang_course_branch" name="chang_course_branch">
				<option value="khorramshahr" <?php selected( $branch, 'khorramshahr' ); ?>>شعبه خرمشهر</option>
				<option value="abadan" <?php selected( $branch, 'abadan' ); ?>>شعبه آبادان</option>
				<option value="both" <?php selected( $branch, 'both' ); ?>>هر دو شعبه (خرمشهر و آبادان)</option>
			</select>
		</div>

		<div class="chang-meta-field">
			<label for="chang_course_instrument_type">دسته فیلتر ساز *</label>
			<select id="chang_course_instrument_type" name="chang_course_instrument_type">
				<option value="keyboard" <?php selected( $instrument_type, 'keyboard' ); ?>>پیانو و کیبورد</option>
				<option value="string" <?php selected( $instrument_type, 'string' ); ?>>تار، سه‌تار، سنتور و عود</option>
				<option value="guitar" <?php selected( $instrument_type, 'guitar' ); ?>>گیتار</option>
				<option value="violin" <?php selected( $instrument_type, 'violin' ); ?>>ویولن و زهی آرشه‌ای</option>
				<option value="vocal" <?php selected( $instrument_type, 'vocal' ); ?>>آواز و سولفژ</option>
				<option value="child" <?php selected( $instrument_type, 'child' ); ?>>موسیقی کودک (اُرف)</option>
				<option value="percussion" <?php selected( $instrument_type, 'percussion' ); ?>>کوبه‌ای (تنبک، دف و کاخون)</option>
			</select>
		</div>

		<div class="chang-meta-field">
			<label for="chang_course_category">عنوان دسته‌بندی روی کارت</label>
			<input type="text" id="chang_course_category" name="chang_course_category" value="<?php echo esc_attr( $category ); ?>" />
		</div>

		<div class="chang-meta-field">
			<label for="chang_course_instructor">نام استاد دوره در این شعبه</label>
			<input type="text" id="chang_course_instructor" name="chang_course_instructor" value="<?php echo esc_attr( $instructor ); ?>" placeholder="مثلاً: استاد سیاوش راد" />
		</div>

		<div class="chang-meta-field">
			<label for="chang_course_schedule">روزها و ساعات تشکیل کلاس</label>
			<input type="text" id="chang_course_schedule" name="chang_course_schedule" value="<?php echo esc_attr( $schedule ); ?>" placeholder="مثلاً: شنبه، دوشنبه و چهارشنبه | ۱۶ تا ۲۱" />
		</div>

		<div class="chang-meta-field">
			<label for="chang_course_tuition">شهریه هر ترم (به تومان)</label>
			<input type="number" id="chang_course_tuition" name="chang_course_tuition" value="<?php echo esc_attr( $tuition ); ?>" />
		</div>

		<div class="chang-meta-field">
			<label for="chang_course_sessions">تعداد جلسات هر ترم</label>
			<input type="number" id="chang_course_sessions" name="chang_course_sessions" value="<?php echo esc_attr( $sessions ); ?>" />
		</div>

		<div class="chang-meta-field">
			<label for="chang_course_age_range">رده سنی مخاطبان</label>
			<input type="text" id="chang_course_age_range" name="chang_course_age_range" value="<?php echo esc_attr( $age_range ); ?>" />
		</div>

		<div class="chang-meta-field">
			<label for="chang_course_level">سطح آموزشی دوره</label>
			<input type="text" id="chang_course_level" name="chang_course_level" value="<?php echo esc_attr( $level ); ?>" />
		</div>
	</div>

	<div class="chang-meta-field" style="direction:rtl; text-align:right; margin-top:12px;">
		<label for="chang_course_bullets">ویژگی‌ها و نکات کلیدی دوره (در هر خط یک مورد بنویسید)</label>
		<textarea id="chang_course_bullets" name="chang_course_bullets" rows="3"><?php echo esc_textarea( $bullets ); ?></textarea>
	</div>

	<div class="chang-meta-field" style="direction:rtl; text-align:right;">
		<label for="chang_course_syllabus">سرفصل‌های آموزشی ترمی (در هر خط به فرمت: عنوان مرحله | توضیح مرحله)</label>
		<textarea id="chang_course_syllabus" name="chang_course_syllabus" rows="4" placeholder="ترم ۱ تا ۲: شناخت ساز و نت‌خوانی پایه | تسلط بر پوزیسیون اول"><?php echo esc_textarea( $syllabus ); ?></textarea>
		<p class="chang-meta-hint">توجه: خلاصه دوره را در بخش «محتوای اصلی نوشته» و عکس دوره را از بخش «تصویر شاخص» در ستون سمت چپ انتخاب کنید.</p>
	</div>
	<?php
}

/**
 * 2. Render Teacher Meta Box
 */
function chang_render_teacher_meta_box( $post ) {
	wp_nonce_field( 'chang_save_teacher_meta', 'chang_teacher_meta_nonce' );

	$branch      = get_post_meta( $post->ID, '_chang_teacher_branch', true ) ?: 'khorramshahr';
	$role        = get_post_meta( $post->ID, '_chang_teacher_role', true ) ?: 'مدرس تخصصی ساز';
	$specialty   = get_post_meta( $post->ID, '_chang_teacher_specialty', true );
	$attendance  = get_post_meta( $post->ID, '_chang_teacher_attendance', true );
	$experience  = get_post_meta( $post->ID, '_chang_teacher_experience', true ) ?: 12;
	$education   = get_post_meta( $post->ID, '_chang_teacher_education', true );
	$pedagogy    = get_post_meta( $post->ID, '_chang_teacher_pedagogy', true );
	$records     = get_post_meta( $post->ID, '_chang_teacher_records', true );
	$course_name = get_post_meta( $post->ID, '_chang_teacher_course_name', true );
	?>
	<div class="chang-meta-grid">
		<div class="chang-meta-field">
			<label for="chang_teacher_branch">شعبه فعالیت استاد *</label>
			<select id="chang_teacher_branch" name="chang_teacher_branch">
				<option value="khorramshahr" <?php selected( $branch, 'khorramshahr' ); ?>>شعبه خرمشهر</option>
				<option value="abadan" <?php selected( $branch, 'abadan' ); ?>>شعبه آبادان</option>
				<option value="both" <?php selected( $branch, 'both' ); ?>>هر دو شعبه (خرمشهر و آبادان)</option>
			</select>
		</div>

		<div class="chang-meta-field">
			<label for="chang_teacher_role">سمت و جایگاه در آموزشگاه</label>
			<input type="text" id="chang_teacher_role" name="chang_teacher_role" value="<?php echo esc_attr( $role ); ?>" placeholder="مثلاً: سرپرست دپارتمان پیانو" />
		</div>

		<div class="chang-meta-field">
			<label for="chang_teacher_specialty">سازهای تخصصی و حوزه تدریس</label>
			<input type="text" id="chang_teacher_specialty" name="chang_teacher_specialty" value="<?php echo esc_attr( $specialty ); ?>" placeholder="مثلاً: پیانو کلاسیک، هارمونی و سولفژ" />
		</div>

		<div class="chang-meta-field">
			<label for="chang_teacher_attendance">روزهای حضور در شعبه</label>
			<input type="text" id="chang_teacher_attendance" name="chang_teacher_attendance" value="<?php echo esc_attr( $attendance ); ?>" placeholder="مثلاً: شنبه، دوشنبه و چهارشنبه (شعبه خرمشهر)" />
		</div>

		<div class="chang-meta-field">
			<label for="chang_teacher_experience">سنوات تدریس (تعداد سال)</label>
			<input type="number" id="chang_teacher_experience" name="chang_teacher_experience" value="<?php echo esc_attr( $experience ); ?>" />
		</div>

		<div class="chang-meta-field">
			<label for="chang_teacher_course_name">نام دوره مرتبط (جهت فرم رزرو)</label>
			<input type="text" id="chang_teacher_course_name" name="chang_teacher_course_name" value="<?php echo esc_attr( $course_name ); ?>" />
		</div>
	</div>

	<div class="chang-meta-field" style="direction:rtl; text-align:right; margin-top:12px;">
		<label for="chang_teacher_education">تحصیلات دانشگاهی و مدارک تخصصی</label>
		<input type="text" id="chang_teacher_education" name="chang_teacher_education" value="<?php echo esc_attr( $education ); ?>" />
	</div>

	<div class="chang-meta-field" style="direction:rtl; text-align:right;">
		<label for="chang_teacher_pedagogy">متد و رویکرد آموزشی استاد</label>
		<textarea id="chang_teacher_pedagogy" name="chang_teacher_pedagogy" rows="3"><?php echo esc_textarea( $pedagogy ); ?></textarea>
	</div>

	<div class="chang-meta-field" style="direction:rtl; text-align:right;">
		<label for="chang_teacher_records">سوابق صحنه‌ای و اجرایی (در هر خط یک مورد بنویسید)</label>
		<textarea id="chang_teacher_records" name="chang_teacher_records" rows="4"><?php echo esc_textarea( $records ); ?></textarea>
		<p class="chang-meta-hint">تصویر پرتره استاد را از بخش «تصویر شاخص» در ستون سمت چپ آپلود نمایید.</p>
	</div>
	<?php
}

/**
 * 3. Render Gallery Meta Box
 */
function chang_render_gallery_meta_box( $post ) {
	wp_nonce_field( 'chang_save_gallery_meta', 'chang_gallery_meta_nonce' );
	$category = get_post_meta( $post->ID, '_chang_gallery_category', true ) ?: 'رسیتال فصلی';
	$date     = get_post_meta( $post->ID, '_chang_gallery_date', true ) ?: '۱۴۰۳';
	$location = get_post_meta( $post->ID, '_chang_gallery_location', true ) ?: 'شعبه خرمشهر';
	?>
	<div class="chang-meta-grid">
		<div class="chang-meta-field">
			<label for="chang_gallery_category">دسته‌بندی یا توضیح کوتاه زیر عنوان</label>
			<input type="text" id="chang_gallery_category" name="chang_gallery_category" value="<?php echo esc_attr( $category ); ?>" />
		</div>
		<div class="chang-meta-field">
			<label for="chang_gallery_location">شعبه یا مکان اجرا</label>
			<input type="text" id="chang_gallery_location" name="chang_gallery_location" value="<?php echo esc_attr( $location ); ?>" />
		</div>
		<div class="chang-meta-field">
			<label for="chang_gallery_date">تاریخ شمسی اجرا</label>
			<input type="text" id="chang_gallery_date" name="chang_gallery_date" value="<?php echo esc_attr( $date ); ?>" />
		</div>
	</div>
	<?php
}

/**
 * 4. Render Lead Meta Box
 */
function chang_render_lead_meta_box( $post ) {
	$phone    = get_post_meta( $post->ID, '_chang_lead_phone', true );
	$branch   = get_post_meta( $post->ID, '_chang_lead_branch', true );
	$course   = get_post_meta( $post->ID, '_chang_lead_course', true );
	$age      = get_post_meta( $post->ID, '_chang_lead_age', true );
	$payment  = get_post_meta( $post->ID, '_chang_lead_payment_choice', true );
	$message  = get_post_meta( $post->ID, '_chang_lead_message', true );
	?>
	<table class="widefat striped" style="direction:rtl; text-align:right;">
		<tbody>
			<tr><th>نام و نام‌خانوادگی هنرجو</th><td><strong><?php echo esc_html( $post->post_title ); ?></strong></td></tr>
			<tr><th>شماره تماس</th><td><a href="tel:<?php echo esc_attr( $phone ); ?>" style="font-family:monospace; font-weight:bold;"><?php echo esc_html( $phone ); ?></a></td></tr>
			<tr><th>شعبه انتخابی</th><td><strong><?php echo 'abadan' === $branch ? 'شعبه آبادان' : 'شعبه خرمشهر'; ?></strong></td></tr>
			<tr><th>ساز یا دوره درخواستی</th><td><?php echo esc_html( $course ); ?></td></tr>
			<tr><th>سن هنرجو</th><td><?php echo esc_html( $age ?: 'ثبت نشده' ); ?></td></tr>
			<tr><th>شیوه پرداخت انتخابی</th><td><?php echo esc_html( $payment ); ?></td></tr>
			<tr><th>پیام و توضیحات هنرجو</th><td><?php echo nl2br( esc_html( $message ?: '—' ) ); ?></td></tr>
		</tbody>
	</table>
	<?php
}

/**
 * Save Post Meta Data
 */
function chang_save_custom_meta_boxes( $post_id ) {
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}

	// Save Course Meta
	if ( isset( $_POST['chang_course_meta_nonce'] ) && wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['chang_course_meta_nonce'] ) ), 'chang_save_course_meta' ) ) {
		$fields = array(
			'chang_course_branch'          => '_chang_course_branch',
			'chang_course_instrument_type' => '_chang_course_instrument_type',
			'chang_course_category'        => '_chang_course_category',
			'chang_course_instructor'      => '_chang_course_instructor',
			'chang_course_schedule'        => '_chang_course_schedule',
			'chang_course_tuition'         => '_chang_course_tuition',
			'chang_course_sessions'        => '_chang_course_sessions',
			'chang_course_age_range'       => '_chang_course_age_range',
			'chang_course_level'           => '_chang_course_level',
		);
		foreach ( $fields as $input => $meta_key ) {
			if ( isset( $_POST[ $input ] ) ) {
				update_post_meta( $post_id, $meta_key, sanitize_text_field( wp_unslash( $_POST[ $input ] ) ) );
			}
		}
		if ( isset( $_POST['chang_course_bullets'] ) ) {
			update_post_meta( $post_id, '_chang_course_bullets', sanitize_textarea_field( wp_unslash( $_POST['chang_course_bullets'] ) ) );
		}
		if ( isset( $_POST['chang_course_syllabus'] ) ) {
			update_post_meta( $post_id, '_chang_course_syllabus', sanitize_textarea_field( wp_unslash( $_POST['chang_course_syllabus'] ) ) );
		}
	}

	// Save Teacher Meta
	if ( isset( $_POST['chang_teacher_meta_nonce'] ) && wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['chang_teacher_meta_nonce'] ) ), 'chang_save_teacher_meta' ) ) {
		$fields = array(
			'chang_teacher_branch'      => '_chang_teacher_branch',
			'chang_teacher_role'        => '_chang_teacher_role',
			'chang_teacher_specialty'   => '_chang_teacher_specialty',
			'chang_teacher_attendance'  => '_chang_teacher_attendance',
			'chang_teacher_experience'  => '_chang_teacher_experience',
			'chang_teacher_education'   => '_chang_teacher_education',
			'chang_teacher_course_name' => '_chang_teacher_course_name',
		);
		foreach ( $fields as $input => $meta_key ) {
			if ( isset( $_POST[ $input ] ) ) {
				update_post_meta( $post_id, $meta_key, sanitize_text_field( wp_unslash( $_POST[ $input ] ) ) );
			}
		}
		if ( isset( $_POST['chang_teacher_pedagogy'] ) ) {
			update_post_meta( $post_id, '_chang_teacher_pedagogy', sanitize_textarea_field( wp_unslash( $_POST['chang_teacher_pedagogy'] ) ) );
		}
		if ( isset( $_POST['chang_teacher_records'] ) ) {
			update_post_meta( $post_id, '_chang_teacher_records', sanitize_textarea_field( wp_unslash( $_POST['chang_teacher_records'] ) ) );
		}
	}

	// Save Gallery Meta
	if ( isset( $_POST['chang_gallery_meta_nonce'] ) && wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['chang_gallery_meta_nonce'] ) ), 'chang_save_gallery_meta' ) ) {
		$fields = array(
			'chang_gallery_category' => '_chang_gallery_category',
			'chang_gallery_location' => '_chang_gallery_location',
			'chang_gallery_date'     => '_chang_gallery_date',
		);
		foreach ( $fields as $input => $meta_key ) {
			if ( isset( $_POST[ $input ] ) ) {
				update_post_meta( $post_id, $meta_key, sanitize_text_field( wp_unslash( $_POST[ $input ] ) ) );
			}
		}
	}
}
add_action( 'save_post', 'chang_save_custom_meta_boxes' );

/**
 * Custom Admin Columns in WordPress Posts List for Courses & Teachers
 */
function chang_course_admin_columns( $columns ) {
	$new_cols = array(
		'cb'       => $columns['cb'],
		'title'    => 'نام ساز و دوره',
		'branch'   => 'شعبه (خرمشهر / آبادان)',
		'teacher'  => 'استاد شعبه',
		'tuition'  => 'شهریه ترم',
		'schedule' => 'روزهای تشکیل کلاس',
		'date'     => $columns['date'],
	);
	return $new_cols;
}
add_filter( 'manage_chang_course_posts_columns', 'chang_course_admin_columns' );

function chang_course_admin_column_content( $column, $post_id ) {
	if ( 'branch' === $column ) {
		$b = get_post_meta( $post_id, '_chang_course_branch', true );
		if ( 'abadan' === $b ) {
			echo '<span style="background:#BF1C2C;color:#fff;padding:3px 8px;border-radius:6px;font-weight:bold;">شعبه آبادان</span>';
		} elseif ( 'both' === $b ) {
			echo '<span style="background:#C29B53;color:#141414;padding:3px 8px;border-radius:6px;font-weight:bold;">هر دو شعبه</span>';
		} else {
			echo '<span style="background:#141414;color:#fff;padding:3px 8px;border-radius:6px;font-weight:bold;">شعبه خرمشهر</span>';
		}
	} elseif ( 'teacher' === $column ) {
		echo esc_html( get_post_meta( $post_id, '_chang_course_instructor', true ) ?: '—' );
	} elseif ( 'tuition' === $column ) {
		$t = (int) get_post_meta( $post_id, '_chang_course_tuition', true );
		echo esc_html( number_format_i18n( $t ) . ' تومان' );
	} elseif ( 'schedule' === $column ) {
		echo esc_html( get_post_meta( $post_id, '_chang_course_schedule', true ) ?: '—' );
	}
}
add_action( 'manage_chang_course_posts_custom_column', 'chang_course_admin_column_content', 10, 2 );

function chang_teacher_admin_columns( $columns ) {
	return array(
		'cb'         => $columns['cb'],
		'title'      => 'نام استاد',
		'branch'     => 'شعبه فعالیت',
		'role'       => 'سمت و تخصص',
		'attendance' => 'روزهای حضور',
		'date'       => $columns['date'],
	);
}
add_filter( 'manage_chang_teacher_posts_columns', 'chang_teacher_admin_columns' );

function chang_teacher_admin_column_content( $column, $post_id ) {
	if ( 'branch' === $column ) {
		$b = get_post_meta( $post_id, '_chang_teacher_branch', true );
		if ( 'abadan' === $b ) {
			echo '<span style="background:#BF1C2C;color:#fff;padding:3px 8px;border-radius:6px;font-weight:bold;">شعبه آبادان</span>';
		} elseif ( 'both' === $b ) {
			echo '<span style="background:#C29B53;color:#141414;padding:3px 8px;border-radius:6px;font-weight:bold;">هر دو شعبه</span>';
		} else {
			echo '<span style="background:#141414;color:#fff;padding:3px 8px;border-radius:6px;font-weight:bold;">شعبه خرمشهر</span>';
		}
	} elseif ( 'role' === $column ) {
		echo esc_html( get_post_meta( $post_id, '_chang_teacher_role', true ) . ' — ' . get_post_meta( $post_id, '_chang_teacher_specialty', true ) );
	} elseif ( 'attendance' === $column ) {
		echo esc_html( get_post_meta( $post_id, '_chang_teacher_attendance', true ) ?: '—' );
	}
}
add_action( 'manage_chang_teacher_posts_custom_column', 'chang_teacher_admin_column_content', 10, 2 );
