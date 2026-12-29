<?php
/**
 * Main Index & Front-Page Template — Chang Music Academy WordPress Theme
 * Renders the root mount node AND full SEO crawlable HTML fallback from WordPress database
 * (Courses by Branch: Khorramshahr & Abadan, Teachers by Branch, Story, Stats, Events, Contact).
 *
 * @package ChangMusicAcademy
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();

$data = function_exists( 'chang_get_full_site_payload' ) ? chang_get_full_site_payload() : array();
?>

<div id="root">
	<!-- Server-Side Rendered SEO & Noscript Fallback from WordPress Database -->
	<main class="max-w-[1360px] mx-auto px-4 py-10" dir="rtl">
		<header class="text-center py-10 border-b border-[#ECEBE8]">
			<h1 class="text-3xl font-black"><?php echo esc_html( $data['heroCMS']['mainTitle'] ?? get_bloginfo( 'name' ) ); ?></h1>
			<p class="mt-2 text-base"><?php echo esc_html( $data['heroCMS']['topBadge'] ?? get_bloginfo( 'description' ) ); ?></p>
			<p class="mt-2 text-sm text-[#525250]">
				<strong><?php echo esc_html( $data['branches']['khorramshahr']['name'] ?? 'شعبه خرمشهر' ); ?>:</strong>
				<?php echo esc_html( $data['branches']['khorramshahr']['address'] ?? '' ); ?>
				|
				<strong><?php echo esc_html( $data['branches']['abadan']['name'] ?? 'شعبه آبادان' ); ?>:</strong>
				<?php echo esc_html( $data['branches']['abadan']['address'] ?? '' ); ?>
			</p>
		</header>

		<?php if ( ! empty( $data['courses'] ) ) : ?>
			<section id="courses" class="py-10 border-b border-[#ECEBE8]">
				<h2 class="text-2xl font-bold mb-4">
					<?php echo esc_html( ( $data['coursesCMS']['titleLine1'] ?? 'سازها و دوره‌های' ) . ' ' . ( $data['coursesCMS']['titleAccent'] ?? 'آموزشی به تفکیک شعبه' ) ); ?>
				</h2>
				<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
					<?php foreach ( $data['courses'] as $course ) : ?>
						<article class="p-5 rounded-2xl border border-[#ECEBE8] bg-white">
							<span class="text-xs font-bold text-[#BF1C2C]">
								<?php echo ( isset( $course['branch'] ) && 'abadan' === $course['branch'] ) ? 'شعبه آبادان' : 'شعبه خرمشهر'; ?>
							</span>
							<h3 class="text-lg font-extrabold mt-1"><?php echo esc_html( $course['title'] ); ?></h3>
							<p class="text-sm mt-2"><?php echo esc_html( $course['shortDesc'] ?? $course['description'] ?? '' ); ?></p>
							<?php if ( ! empty( $course['instructorName'] ) ) : ?>
								<p class="text-xs mt-2 font-bold">مدرس: <?php echo esc_html( $course['instructorName'] ); ?></p>
							<?php endif; ?>
							<?php if ( ! empty( $course['branchSchedule'] ) ) : ?>
								<p class="text-xs mt-1">برنامه کلاسی: <?php echo esc_html( $course['branchSchedule'] ); ?></p>
							<?php endif; ?>
						</article>
					<?php endforeach; ?>
				</div>
			</section>
		<?php endif; ?>

		<?php if ( ! empty( $data['teachers'] ) ) : ?>
			<section id="teachers" class="py-10 border-b border-[#ECEBE8]">
				<h2 class="text-2xl font-bold mb-4">
					<?php echo esc_html( ( $data['teachersCMS']['titleLine1'] ?? 'اساتید برجسته' ) . ' ' . ( $data['teachersCMS']['titleAccent'] ?? 'شعبه خرمشهر و آبادان' ) ); ?>
				</h2>
				<div class="grid grid-cols-1 md:grid-cols-4 gap-6">
					<?php foreach ( $data['teachers'] as $teacher ) : ?>
						<article class="p-5 rounded-2xl border border-[#ECEBE8] bg-white">
							<span class="text-xs font-bold text-[#BF1C2C]">
								<?php echo ( isset( $teacher['branch'] ) && 'abadan' === $teacher['branch'] ) ? 'شعبه آبادان' : 'شعبه خرمشهر'; ?>
							</span>
							<h3 class="text-lg font-extrabold mt-1"><?php echo esc_html( $teacher['name'] ); ?></h3>
							<p class="text-xs text-[#BF1C2C] font-bold"><?php echo esc_html( $teacher['role'] ); ?></p>
							<p class="text-sm mt-1"><?php echo esc_html( $teacher['specialty'] ); ?></p>
						</article>
					<?php endforeach; ?>
				</div>
			</section>
		<?php endif; ?>

		<?php if ( ! empty( $data['storyCMS'] ) ) : ?>
			<section id="story" class="py-10 border-b border-[#ECEBE8]">
				<h2 class="text-2xl font-bold mb-3">
					<?php echo esc_html( ( $data['storyCMS']['titleLine1'] ?? '' ) . ' ' . ( $data['storyCMS']['titleAccent'] ?? '' ) ); ?>
				</h2>
				<p class="text-sm leading-relaxed"><?php echo esc_html( $data['storyCMS']['leadParagraph'] ?? '' ); ?></p>
				<p class="text-sm leading-relaxed mt-2"><?php echo esc_html( $data['storyCMS']['secondParagraph'] ?? '' ); ?></p>
			</section>
		<?php endif; ?>

		<?php if ( ! empty( $data['eventsCMS']['galleryItems'] ) ) : ?>
			<section id="events" class="py-10 border-b border-[#ECEBE8]">
				<h2 class="text-2xl font-bold mb-4">
					<?php echo esc_html( ( $data['eventsCMS']['titleLine1'] ?? 'کنسرت‌ها و' ) . ' ' . ( $data['eventsCMS']['titleAccent'] ?? 'گالری صحنه چنگ' ) ); ?>
				</h2>
				<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
					<?php foreach ( $data['eventsCMS']['galleryItems'] as $gal ) : ?>
						<article class="p-5 rounded-2xl border border-[#ECEBE8] bg-white">
							<h3 class="text-lg font-extrabold"><?php echo esc_html( $gal['title'] ?? '' ); ?></h3>
							<p class="text-xs text-[#BF1C2C] mt-1">
								<?php echo esc_html( ( $gal['location'] ?? '' ) . ' · ' . ( $gal['date'] ?? '' ) ); ?>
								<?php if ( ! empty( $gal['photos'] ) && is_array( $gal['photos'] ) ) : ?>
									<?php echo esc_html( ' · ' . count( $gal['photos'] ) . ' تصویر' ); ?>
								<?php endif; ?>
							</p>
							<?php if ( ! empty( $gal['description'] ) ) : ?>
								<p class="text-sm mt-2"><?php echo esc_html( $gal['description'] ); ?></p>
							<?php endif; ?>
						</article>
					<?php endforeach; ?>
				</div>
			</section>
		<?php endif; ?>
	</main>
</div>

<?php
get_footer();
