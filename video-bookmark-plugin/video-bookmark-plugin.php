<?php
/**
 * Plugin Name: Video Bookmark Plugin
 * Description: ইউজার ভিডিওর নির্দিষ্ট সময় Bookmark করে পরে সেই পয়েন্ট থেকে দেখতে পারবে (Delete অপশনসহ)।
 * Version: 1.0
 * Author: RKC
 */

if ( ! defined( 'ABSPATH' ) ) exit;

class Video_Bookmark_Plugin {

    public function __construct() {
        add_shortcode( 'video_bookmark', [ $this, 'render_video' ] );
        add_action( 'wp_enqueue_scripts', [ $this, 'enqueue_assets' ] );
    }

    public function enqueue_assets() {
        wp_enqueue_style( 'vb-style', plugin_dir_url(__FILE__).'assets/video-bookmark.css' );
        wp_enqueue_script( 'vb-script', plugin_dir_url(__FILE__).'assets/video-bookmark.js', [], '1.0', true );
    }

    public function render_video() {
        ob_start(); ?>
        <div class="vb-container">
            <video id="vb-video" width="600" controls>
                <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
                Your browser does not support HTML5 video.
            </video>

            <div class="vb-controls">
                <button id="addBookmark">Add Bookmark</button>
                <ul id="bookmarkList"></ul>
            </div>
        </div>
        <?php
        return ob_get_clean();
    }
}

new Video_Bookmark_Plugin();
