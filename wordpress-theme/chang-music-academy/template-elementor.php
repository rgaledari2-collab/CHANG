<?php
/**
 * Template Name: قالب تمام‌عرض المنتور چنگ
 * Template Post Type: page, post
 *
 * Full-width Elementor-compatible template so the site owner can build or edit
 * any page visually using Elementor drag-and-drop widgets with RTL styling.
 *
 * @package ChangMusicAcademy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>

<main id="chang-elementor-main" class="chang-elementor-canvas" dir="rtl">
	<?php
	while ( have_posts() ) :
		the_post();
		the_content();
	endwhile;
	?>
</main>

<?php
get_footer();
