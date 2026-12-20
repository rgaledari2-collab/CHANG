<?php
/**
 * Header Template — Chang Music Academy WordPress Theme
 *
 * @package ChangMusicAcademy
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$chang_payload = function_exists( 'chang_get_full_site_payload' ) ? chang_get_full_site_payload() : array();
$site_name     = ! empty( $chang_payload['siteName'] ) ? $chang_payload['siteName'] : get_bloginfo( 'name' );
$slogan        = ! empty( $chang_payload['slogan'] ) ? $chang_payload['slogan'] : get_bloginfo( 'description' );
?><!DOCTYPE html>
<html <?php language_attributes(); ?> dir="rtl">
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
	<meta name="description" content="<?php echo esc_attr( $site_name . ' - ' . $slogan ); ?>" />
	<meta name="theme-color" content="#FCFCFB" />
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
	<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'bg-[#FCFCFB] text-[#141414] antialiased selection:bg-[#BF1C2C] selection:text-white' ); ?>>
<?php wp_body_open(); ?>
