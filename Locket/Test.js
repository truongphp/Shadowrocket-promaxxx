// ============================================================
var LOCKET_WIDGET_FRAME_URL = "https://i.ibb.co/JFwCy0Lq/Shin-chan-1.png";
var LOCKET_WIDGET_FRAME_UID = "custom_7e9a3c12f8b40d51";

// ============================================================
//  VĂN TRƯỜNG — BẢNG ĐIỀU KHIỂN (khai báo 1 lần, sửa 1 chỗ)
//  Mắt 1 · GOLD  : khoá mở bằng VanTruong_Core.js (RevenueCat)
//                  Test.js chỉ bật cờ, KHÔNG chứa logic RevenueCat
//  Mắt 2 · CLOUDFLARE : Worker riêng của anh, mọi call AI/khung/auto 🔥 đi qua đây
// ============================================================
var VT_WORKER_HOST = "vantruong.cocxoai091107.workers.dev";
var VT_WORKER_BASE = "https://" + VT_WORKER_HOST;
var VT_GOLD_ENABLED = true;

var VT_API = {
    generateFilteredImage: VT_WORKER_BASE + "/generateFilteredImage",
    getFilters: VT_WORKER_BASE + "/getFilters",
    frames: VT_WORKER_BASE + "/frames",
    aiKontext: VT_WORKER_BASE + "/ai/kontext",
    aiCfImg2Img: VT_WORKER_BASE + "/ai/cf-img2img",
    autoConfig: VT_WORKER_BASE + "/auto/config",
    autoRunNow: VT_WORKER_BASE + "/auto/run-now",
    debugLast: VT_WORKER_BASE + "/debug/last"
};
// ============================================================
// Locket Remote Config Rewrite (Custom Clean Edition)
// Endpoint: firebaseremoteconfig.googleapis.com
// Dùng cho: Loon / Quantumult X / Surge / Shadowrocket
// ============================================================

var ua = (typeof $request !== "undefined" && $request && $request.headers)
    ? ($request.headers["User-Agent"] || $request.headers["user-agent"] || "")
    : "";
var obj = {};
try {
    obj = JSON.parse($response.body);
} catch (e) {
    obj = {};
}

if (!obj || typeof obj !== "object") {
    obj = {};
}

if (!ua || ua.includes("Locket")) {
    // Ép trạng thái cập nhật và vô hiệu hóa cache cũ của iOS
    obj.state = "UPDATE";
    obj.templateVersion = String(Date.now());
    obj.Attention = "Chúc mừng bạn! Vui lòng không bán hoặc chia sẻ cho người khác!";
    obj.entries = obj.entries || {};
    obj.entries.cache_ttl_seconds = "0";
    obj.entries.client_cache_ttl_sec = "0";

    // ============================================================
    // 1. CẤU HÌNH GOLD, FEATURE GATES & PAYWALL
    //    (Mỗi cờ chỉ khai báo MỘT lần — không bật rồi tắt ở phần sau)
    // ============================================================
    Object.assign(obj.entries, {
        feature_gates: JSON.stringify({
            app_icon_picker: "enabled",
            app_icons: "enabled",
            camera_roll: "enabled",
            camera_theme: "enabled",
            camera_themes: "enabled",
            camera_themes_config: "enabled",
            camera_theme_sheet: "enabled",
            camera_themes_sheet: "enabled",
            camera_theme_picker: "enabled",
            camera_color: "enabled",
            camera_colors: "enabled",
            camera_timer: "enabled",
            photo_timer: "enabled",
            camera_countdown: "enabled",
            camera_timer_button: "enabled",
            camera_zoom_button: "enabled",
            ultra_wide_camera: "enabled",
            camera_ultra_wide: "enabled",
            camera_filter_sheet: "enabled",
            camera_filters_sheet: "enabled",
            camera_filter_picker: "enabled",
            ai_moments: "enabled",
            ai_moment: "enabled",
            ai_generation: "enabled",
            ai_styles: "enabled",
            locket_ai: "enabled",
            locket_ai_generation: "enabled",
            unblur_moments: "enabled",
            unblur_photos: "enabled",
            view_gold_photos: "enabled",
            view_ai_photos: "enabled",
            gold_moments_viewing: "enabled",
            gold_moments: "enabled",
            exclusive_moments: "enabled",
            custom_widget_frames: "enabled",
            widget_frames: "enabled",
            widget_frame: "enabled",
            frames: "enabled",
            locket_views: "enabled",
            long_captions: "enabled",
            longer_video: "enabled",
            unlimited_friends: "enabled",
            priority_support: "enabled",
            profile_badge: "enabled",
            remove_ads: "enabled",
            video: "enabled",
            video_length: "enabled",
            streak_recovery: "enabled",
            streak_reminders: "enabled",
            camera_filters: "enabled",
            camera_filter: "enabled",
            filter: "enabled",
            filters: "enabled",
            holiday_effects: "enabled",
            holiday_filters: "enabled",
            holiday_filter: "enabled",
            photo_filters: "enabled",
            profile_cover: "enabled",
            profile_cover_photo: "enabled",
            profile_customization: "enabled",
            link_caption: "enabled",
            link_captions: "enabled"
        }),
        upsell_features: JSON.stringify({
            app_icon_picker: false,
            app_icons: false,
            camera_roll: false,
            camera_theme: false,
            camera_themes: false,
            camera_color: false,
            locket_views: false,
            remove_ads: false,
            custom_widget_frames: false,
            widget_frames: false,
            filter: false,
            filters: false,
            camera_filter: false,
            camera_filters: false,
            holiday_filter: false,
            holiday_filters: false,
            holiday_effects: false
        }),
        country_code: "US",
        region_code: "US",
        is_us_user: "true",
        camera_filters_enabled: "true",
        camera_filter_enabled: "true",
        holiday_filters_enabled: "true",
        camera_filter_gold_only: "false",
        camera_filters_gold_only: "false",
        holiday_filters_gold_only: "false",
        filter_paywall_enabled: "false",
        camera_filter_paywall_enabled: "false",
        filter_upsell_enabled: "false",
        require_gold_for_filters: "false",
        free_filters_enabled: "true",
        camera_filter_sheet_selection_enabled: "true",
        sheet_filters_selectable: "true",
        dismiss_filter_sheet_on_select: "true",
        camera_filter_max_count: "50",
        max_camera_filters: "50",
        paywall_presentation_config: JSON.stringify({
            uid: "paywall_testflight",
            onboarding: false,
            after_sent_moment: false,
            after_moment: false,
            after_capture: false,
            on_foreground: false,
            holiday_effects: false,
            camera_filters: false,
            filters: false,
            interval: 2592000,
            profile_banner: true
        }),
        feature_discovery_popup_config: JSON.stringify({
            tag: "LOCKET GOLD ",
            tag_gradient: true,
            tag_style: "gold_gradient",
            title: "Unlock LocketGold Premium ",
            feature_set: [
                {
                    title: "Tài khoản đã được Unlock Premium by Văn Trường",
                    body: "Flex với bạn bè ngay nào!🔥",
                    imageURL: "https://i.ibb.co/HpbLbmvM/IMG-9027.jpg"
                }
            ],
            primary_button_title: "Xong",
            campaign: "locket_gold_welcome_v3",
            start_at: "2007-11-09T00:00:00",
            end_at: "2099-12-31T23:59:59",
            use_local_time_zone: true
        }),
        android_subscribe_gold_button_enabled: "false",
        profile_badge_visible: "true",
        lunar_new_year_app_icon_enabled: "true",
        settings_tiktok_url: "https://www.tiktok.com/@v.truongg09127?_r=1&_t=ZS-9BBNNnCuv0E",
        star_sign_caption_image_url: "https://storage.googleapis.com/locket-public/overlays/star_signs"
    });

    // ============================================================
    // 2. CHẶN QUẢNG CÁO & TẮT TRACKING (SENTRY)
    // ============================================================
    Object.assign(obj.entries, {
        history_ads_mode: "off",
        history_ads_prefetch_count: "0",
        history_ads_prefetch_immediate: "false",
        history_ads_prefetch_reroute: "false",
        history_ads_dynamic_insertion: "false",
        history_ads_refresh_prefetch_on_foreground: "false",
        history_ads_floor_price: "0",
        history_ads_floor_price_att: "0",
        history_ad_log_displayed_on_background: "false",
        history_ads_debug_menu: "false",
        sentry_sample_rate: "0",
        sentry_network_tracing: "false",
        sentry_performance_tracking: "false",
        sentry_trace_sample_rate: "0",
        sentry_profiles_sample_rate: "0",
        nimbus_cancellable_requests: "true",
        history_ads_nimbus_interceptors: JSON.stringify([]),
        history_ads_nimbus_formats: JSON.stringify([]),
        nimbus_errors_logged_override: JSON.stringify({ "NimbusFetchError": 0, "NimbusRateLimitError": 0 })
    });

    // ============================================================
    // 3. CAMERA, VIDEO & UPLOAD — MỘT NGUỒN DUY NHẤT, KHÔNG GHI ĐÈ CHÉO
    //    Giữ 45s / 0.8 Mbps / 100MB của Văn Trường
    //    Hẹn giờ + zoom + góc siêu rộng: BẬT ĐỒNG BỘ (nút cũng hiện)
    // ============================================================
    var MY_VIDEO_DURATION = 45.0;
    var QUALITY_MBPS = 0.8;
    var MAX_SIZE_BYTES = 104857600; // 100MB
    var durationStr = MY_VIDEO_DURATION.toString();

    var cameraConfig = {
        gold_max_duration: MY_VIDEO_DURATION,
        goldMaxDuration: MY_VIDEO_DURATION,
        max_duration: MY_VIDEO_DURATION,
        maxDuration: MY_VIDEO_DURATION,
        quality_mbps: QUALITY_MBPS,
        qualityMbps: QUALITY_MBPS,
        timer_enabled: true,
        camera_timer_enabled: true,
        photo_timer_enabled: true,
        capture_timer_enabled: true,
        countdown_enabled: true,
        timer_button: true,
        timerButton: true,
        show_timer_button: true,
        showTimerButton: true,
        camera_timer_button_enabled: true,
        cameraTimerButtonEnabled: true,
        timer_options: [3, 5, 10],
        timerOptions: [3, 5, 10],
        countdown_options: [3, 5, 10],
        countdownOptions: [3, 5, 10],
        zoom_enabled: true,
        zoom_levels: [0.5, 1],
        zoomLevels: [0.5, 1],
        zoom_options: [0.5, 1],
        zoomOptions: [0.5, 1],
        zoom_button: true,
        zoomButton: true,
        show_zoom_button: true,
        showZoomButton: true,
        zoom_selector_enabled: true,
        zoomSelectorEnabled: true,
        ultra_wide: true,
        ultraWide: true,
        ultra_wide_enabled: true,
        ultraWideEnabled: true,
        wide_camera_enabled: true,
        wideCameraEnabled: true,
        volume_button: true,
        volumeButton: true,
        flash_button: true,
        telephoto: true,
        srgb: true,
        lanczos: true
    };

    var cameraRollConfig = {
        gold_max_duration: MY_VIDEO_DURATION,
        goldMaxDuration: MY_VIDEO_DURATION,
        video_max_duration: MY_VIDEO_DURATION,
        videoMaxDuration: MY_VIDEO_DURATION,
        max_duration: MY_VIDEO_DURATION,
        maxDuration: MY_VIDEO_DURATION,
        trim_max_duration: MY_VIDEO_DURATION,
        trimMaxDuration: MY_VIDEO_DURATION,
        camera_roll_max_duration: MY_VIDEO_DURATION,
        camera_roll_video_max_duration: MY_VIDEO_DURATION,
        max_file_size: MAX_SIZE_BYTES,
        max_upload_bytes: MAX_SIZE_BYTES,
        max_size_bytes: MAX_SIZE_BYTES,
        quality_mbps: QUALITY_MBPS,
        qualityMbps: QUALITY_MBPS,
        trimming_enabled: true,
        trim_enabled: true,
        flash_button: true
    };

    obj.entries.camera = JSON.stringify(cameraConfig);
    obj.entries.camera_roll = JSON.stringify(cameraRollConfig);

    Object.assign(obj.entries, {
        live_photos: JSON.stringify({
            capture: true,
            video: true,
            viewing: true,
            catch_up: true,
            widget_playback: true,
            widget_looping_mode: "never"
        }),
        capture_classification_config: JSON.stringify({
            detection: true,
            debug_caption: false,
            expanded_sheet_legacy_support: true,
            display_reaction_suggestions: true
        }),
        camera_roll_preview_enabled: "true",
        camera_roll_video_enabled: "true",
        camera_roll_video_upload_enabled: "true",
        internal_camera_roll_video_upload_enabled: "true",
        longer_camera_roll_videos_enabled: "true",
        longer_videos: "true",
        camera_roll_video_trimming_enabled: "true",
        camera_roll_video_max_duration: durationStr,
        camera_roll_max_duration: durationStr,
        camera_roll_duration: durationStr,
        max_video_duration: durationStr,
        video_max_duration: durationStr,
        video_trim_max_duration: durationStr,
        trim_max_duration: durationStr,
        gold_max_duration: durationStr,
        goldMaxDuration: durationStr,
        max_file_size: MAX_SIZE_BYTES.toString(),
        max_upload_bytes: MAX_SIZE_BYTES.toString(),
        max_size_bytes: MAX_SIZE_BYTES.toString(),
        max_video_file_size: MAX_SIZE_BYTES.toString(),
        video_quality_mbps: QUALITY_MBPS.toString(),
        video_sound_enabled: "true",
        microphone_enabled: "true",
        camera_microphone_enabled: "true",
        audio_session_deactivation_enabled: "true",
        zoom_enabled: "true",
        camera_zoom_levels: "[0.5,1]",
        camera_zoom_options: "[0.5,1]",
        camera_zoom_button_enabled: "true",
        zoom_button_enabled: "true",
        show_zoom_button: "true",
        zoom_selector_enabled: "true",
        camera_timer_enabled: "true",
        camera_timer_button_enabled: "true",
        timer_button_enabled: "true",
        show_timer_button: "true",
        photo_timer_enabled: "true",
        photo_timer_button_enabled: "true",
        capture_timer_enabled: "true",
        countdown_enabled: "true",
        camera_timer_options: "[3,5,10]",
        photo_timer_options: "[3,5,10]",
        ultra_wide_enabled: "true",
        ultraWideEnabled: "true",
        camera_ultra_wide_enabled: "true",
        upload_main: "false",
        upload_main_image_quality: "1.0",
        upload_main_image_size: "1440",
        upload_thumbnail_image_quality: "1.0",
        upload_thumbnail_image_size: "1020",
        photo_quality_balance: "quality",
        android_photo_quality_balance: "quality",
        upload_use_webp_thumbnail: "true",
        android_upload_use_webp_thumbnail: "true",
        camera_video_recording: JSON.stringify({
            default: { maximum_duration: 45000, size: 1080, file_type: "mp4", video_codec: "h265" },
            gold: { maximum_duration: 45000, size: 1080, file_type: "mp4", video_codec: "h265" }
        }),
        android_camera_video_recording: JSON.stringify({
            default: { maximum_duration: 45000, size: 1080, file_type: "mp4", video_codec: "h265" },
            gold: { maximum_duration: 45000, size: 1080, file_type: "mp4", video_codec: "h265" }
        })
    });

    // ============================================================
    // 4. BẠN BÈ, GIỚI HẠN & ĐỀ XUẤT KẾT BẠN
    // ============================================================
    Object.assign(obj.entries, {
        max_friends_count: "999999",
        friend_limit_mode: "0",
        soft_friend_limit_threshold_count: "999999",
        show_friend_limit_on_cam: "false",
        signup_max_friends_count: "999999",
        celebrity_inbox_limit: "999999",
        celebrity_inbox_enabled: "true",
        celebrity_vip_qr_redemption_enabled: "true",
        friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
        friends_sheet_locket_count_config: JSON.stringify({
            items: [
                { threshold: 0, icon_name: "heart" },
                { threshold: 1, icon_name: "heart.fill" },
                { threshold: 10, emoji: "🤍" },
                { threshold: 100, emoji: "💛" },
                { threshold: 500, emoji: "❤️🔥" },
                { threshold: 1000, emoji: "🌟🫶🌟" },
                { threshold: 2000, emoji: "✨💟✨" },
                { threshold: 5000, emoji: "⚡️😵💫⚡" },
                { threshold: 10000, emoji: "✨⚡️😱⚡✨" }
            ]
        }),
        friend_locket_count_config: JSON.stringify({
            items: [
                { threshold: 0, icon_name: "heart" },
                { threshold: 1, icon_name: "heart.fill" },
                { threshold: 10, emoji: "🤍" },
                { threshold: 100, emoji: "💛" },
                { threshold: 500, emoji: "❤️🔥" },
                { threshold: 1000, emoji: "✨💗✨" },
                { threshold: 2000, emoji: "✨️⭐️✨" },
                { threshold: 5000, emoji: "✨💎✨" },
                { threshold: 10000, emoji: "✨🔐💛✨" }
            ]
        }),
        new_friends_monitoring_enabled: "true",
        improved_friend_suggestions: "true",
        show_friend_suggestions_by_default: "true",
        emoji_friend_suggestions: "true",
        friend_suggestions_v2: "true",
        prompt_contact_permissions_on_search: "true",
        populate_phone_numbers_from_suggest_friends: "true",
        hide_friends_enabled: "true",
        hide_invite_links: "false",
        hide_skip_contacts: "true",
        show_all_contacts: "true",
        show_invite_suggestions: "true",
        show_no_friends_bottom_sheet: "false",
        signup_allow_skip_add_friends: "true",
        signup_custom_profile_picture: "true",
        user_data_export_enabled: "true",
        username_suggestions_enabled: "true"
    });

    // ============================================================
    // 5. MOMENTS, STREAK, CHAT & TƯƠNG TÁC
    // ============================================================
    try {
        var streak = JSON.parse(obj.entries.streak_config || "{}");
        streak.minimum_recovery_count = 0;
        streak.minimum_display_count = 0;
        obj.entries.streak_config = JSON.stringify(streak);
    } catch (e) {}

    Object.assign(obj.entries, {
        daily_reminder_config: JSON.stringify({
            is_time_sensitive: true,
            items: [
                {
                    day: 1,
                    title_string: { en: "Lên hình đi ba, Locket mốc rồi 💛" },
                    streak_body_string: { en: "Chụp lẹ cứu chuỗi 🔥#streak#. Mất rồi đừng đổ tại app nha." },
                    body_string: { en: "Chụp đại đi, bạn mày coi Locket chứ có chấm thi hoa hậu đâu ⭐️" },
                    body_string_plural: { en: "Chụp đại đi, bạn mày coi Locket chứ có chấm thi hoa hậu đâu ⭐️" }
                },
                {
                    day: 3,
                    hour: 10,
                    title_string: { en: "Ủa, ghost luôn cả bạn bè hả? 👻" },
                    body_string: { en: "Im hơi #day# ngày rồi. Gửi tấm ảnh cho tụi nó biết mày vẫn online coi." },
                    body_string_plural: { en: "Im hơi #day# ngày rồi. Gửi tấm ảnh cho tụi nó biết mày vẫn online coi." }
                },
                {
                    day: 7,
                    hour: 19,
                    title_string: { en: "Bạn mày sắp đăng bài tìm người rồi 💛" },
                    body_string: { en: "Mất tích #day# ngày. Comeback bằng một tấm selfie, khỏi cần họp báo." },
                    body_string_plural: { en: "Mất tích #day# ngày. Comeback bằng một tấm selfie, khỏi cần họp báo." }
                },
                {
                    day: 14,
                    hour: 10,
                    title_string: { en: "Ủa, tải app về để trang trí màn hình hả? 🫶" },
                    body_string: { en: "#day# ngày chưa chụp. Bấm một tấm cho cái icon vàng có việc làm coi." },
                    body_string_plural: { en: "#day# ngày chưa chụp. Bấm một tấm cho cái icon vàng có việc làm coi." }
                }
            ]
        }),
        moment_views_enabled: "true",
        moment_views_v2: "true",
        record_moment_views: "true",
        notify_moment_views: "true",
        get_moment_views_as_cloud_function: "true",
        moment_reactions_v2: "true",
        chat_reactions_enabled: "true",
        conversation_reactions: "true",
        typing_indicators_enabled: "true",
        unsend_message_enabled: "true",
        reply_prototype_enabled: "true",
        messages_integration: "true",
        conversations_enabled: "true",
        fetch_moments_in_conversation: "true",
        hide_chat_button: "false",
        groups_enabled: "true",
        group_contact_invites_enabled: "true",
        groups_onboarding_accept_invite_preview_enabled: "true",
        group_scrapbook_config: JSON.stringify({
            enabled: true,
            moment_limit: 999999999,
            default_layout: {
                show_member_joined: true,
                parallax_percentage: 50,
                is_device_tilt_enabled: false,
                cutout_percentage: 100
            },
            photos_button_enabled: true
        }),
        chat_hyperlink_enabled_mode: "always_enabled",
        conversation_drafts_enabled: "true",
        send_to_self_only_mode: "always_enabled",
        time_travel_rewind_v2_enabled: "true",
        calendar_delete_moment_enabled: "true",
        calendar_rewind_enabled: "false",
        locket_yearbook_story_sharing_encouraged: "true",
        rollcall_enabled: "true",
        rollcall_comment_actions: "true",
        rollcall_profile_button: "true",
        rollcall_prompt_export_after_share: "true",
        rollcall_confirm_skip_tagging: "false",
        rollcall_tap_to_tag_enabled: "false",
        moment_upload_queue_persistence_v2: "1"
    });

    // ============================================================
    // 6. WIDGET CUSTOM FRAME, THÔNG BÁO & GIAO DIỆN (BẬT ĐỊA CHỈ + FOCUS)
    // ============================================================
    Object.assign(obj.entries, {
        widget_frame_event_max_images: "10",
        android_widget_frame_event_enabled: "true",
        widget_badge_enabled: "true",
        widget_badge_v2: "true",
        widget_stale_state_enabled: "false",
        widget_last_sent_indicator: "false",
        widget_sync_token_reload_mode: "clearTokenNever",
        widget_frame_event: JSON.stringify({
            uid: typeof LOCKET_WIDGET_FRAME_UID === "string" ? LOCKET_WIDGET_FRAME_UID : "blank",
            url: typeof LOCKET_WIDGET_FRAME_URL === "string" ? LOCKET_WIDGET_FRAME_URL : "https://i.ibb.co/JFwCy0Lq/Shin-chan-1.png",
            use_local_time_zone: true,
            placement: "below",
            start_at: "2020-01-01T00:00:00",
            end_at: "2099-12-31T23:59:59",
            custom_widget_frames: []
        }),
        live_activity_onboarding: "true",
        live_activity_onboarding_variant: "friending",
        register_live_activity_push_to_start_token: "true",
        live_activity_remove_stale_start_token: "true",
        notification_preferences_live_activities: "true",
        notification_preferences: "true",
        notification_reply_body_visible: "true",
        prompt_notification_permissions_after_friending: "true",
        activity_bar_enabled: "true",
        journal_activity_bar_enabled: "true",
        // BẬT ĐỊA CHỈ (location: true) VÀ FOCUS NỘI DUNG ẢNH (focus_animation: true)
        journal_settings: JSON.stringify({
            debug_menu_enabled: false,
            focus_animation: true,
            compact_header: true,
            friends_button: true,
            reverse_scroll_direction: false,
            streak_visualization: true,
            streak_visualization_style: "gradient",
            streak_header_minimum_count: 0,
            streak_visualization_minimum_count: 2,
            overlay_indicators: {
                location: true,
                music: true,
                static_content: true,
                weather: true
            }
        }),
        qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
        birthday_feature_config: JSON.stringify({ profile_menu: true, prompt_interval: 1209600, show_frame: true }),
        calendar_friend_birthdays: JSON.stringify({ fetching: true, calendar_display: true, feature_popup: true, settings_visibility_toggle_enabled: true, fetch_ttl_seconds: 86400 }),
        custom_profile_pics: "true",
        profile_menu_v2_enabled: "true"
    });

    // ============================================================
    // 7. HỆ THỐNG CDN, CACHE & STORAGE ĐẦY ĐỦ
    // ============================================================
    Object.assign(obj.entries, {
        cdn_domain_replacements: JSON.stringify({ "firebasestorage.googleapis.com": "cdn.locketcamera.com" }),
        cdn_domain_replacements_video: "true",
        storage_bucket: "gs://locket-img",
        storage_bucket_video: "gs://locket-video",
        camera_filter_storage_bucket: "gs://locket-filters",
        image_cache_max_age_sec: "157680000",
        image_cache_max_size: "400000000",
        history_cache_age_days: "1000",
        user_cache_max_age_sec: "691200",
        friends_cache_max_age_sec: "2592000",
        image_fetch_cache: "true",
        image_cache_use_shared: "true",
        use_doc_dir_for_image_cache: "true",
        efficient_history_cache_invalidation: "true",
        timestamp_based_history_fetches: "true",
        get_latest_moment_v2: "true",
        fetch_users_from_cloud_function: "true",
        refresh_interval: "60",
        firestore_refresh_v2: "true",
        firestore_refresh_v3: "true",
        keychain_access_retries: "true",
        blocked_users_cached_sync_enabled: "true",
        beta_features_enabled: "true",
        join_testflight_enabled: "true",
        safety_center: "true",
        help_center: "true",
        support_v2: "true",
        privacy_choices_setting: "true",
        request_att_permission: "true",
        invite_link_preview_variant: "4",
        share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
        share_history_prompt_enabled: "false",
        use_thumbnails_for_sharing: "true",
        use_thumbnails_in_timeline: "true",
        upload_use_webp_thumbnails: "true",
        persist_onboarding_step: "true",
        onboarding_contact_permission_step: "true",
        history_undo_send_enabled: "true",
        review_caption_location_enabled: "false",
        liquid_glass_navigation_enabled: "1"
    });

    // ============================================================
    // 8. OVERLAY & CUSTOM CAPTIONS (ĐÃ LỌC BỎ CAPTION CÁ NHÂN TÁC GIẢ KHÁC)
    // ============================================================
    Object.assign(obj.entries, {
        overlay_navigator_enabled: "true",
        overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),
        captions_enabled: "true",
        music_caption_enabled: "true",
        music_caption_song_preview_enabled: "true",
        link_caption_enabled: "true",
        link_caption_link_enabled: "true",
        overlay_dynamic_captions: JSON.stringify([
            "standard", "poll", "color_palette", "review", "music", "location",
            "weather", "time", "streak", "star_sign", "link", "party_time", "locket_count",
            "good_morning", "goodnight", "ootd", "miss_you", "custom", "phunu_2010", "halloween_2026"
        ]),
        overlay_items: JSON.stringify([
            {
                section: "🎨 General",
                items: [
                    { overlay_id: "caption:standard", source: "local", caption: { type: "standard" }, sort_order: 0 },
                    { overlay_id: "caption:poll", source: "local", caption: { type: "poll" }, sort_order: 1 },
                    { overlay_id: "caption:color_palette", source: "local", caption: { type: "color_palette" }, sort_order: 2 },
                    { overlay_id: "caption:review", source: "local", caption: { type: "review" }, sort_order: 3 },
                    { overlay_id: "caption:music", source: "local", caption: { type: "music" }, sort_order: 4 },
                    { overlay_id: "caption:location", source: "local", caption: { type: "location" }, sort_order: 5 },
                    { overlay_id: "caption:weather", source: "local", caption: { type: "weather" }, sort_order: 6 },
                    { overlay_id: "caption:time", source: "local", caption: { type: "time" }, sort_order: 7 },
                    { overlay_id: "caption:streak", source: "local", caption: { type: "streak" }, sort_order: 8 },
                    { overlay_id: "caption:star_sign", source: "local", caption: { type: "star_sign" }, sort_order: 9 },
                    { overlay_id: "caption:quote", source: "local", caption: { type: "quote" }, sort_order: 10 },
                    { overlay_id: "caption:breaking_news", source: "local", caption: { type: "breaking_news" }, sort_order: 11 },
                    { overlay_id: "caption:link", source: "local", caption: { type: "link" }, sort_order: 3 },
                    { overlay_id: "caption:live", source: "local", caption: { type: "live" }, sort_order: 13 },
                    { overlay_id: "caption:locket_count", source: "local", caption: { type: "locket_count" }, sort_order: 14 }
                ]
            },
            {
                section: "🎨 Decorative by Văn Trường",
                items: [
                    { overlay_id: "caption:quangthanh06", source: "remote", caption: { background: { colors: ["#B8E7FF", "#A8F5D0", "#DCCBFF"] }, max_lines: 1, text: "💻 By Văn Trường", text_color: "#183153", type: "static_content" } },
                    { overlay_id: "caption:Hieon", source: "remote", caption: { background: { colors: ["#B8E7FF", "#A8F5D0", "#DCCBFF"] }, max_lines: 1, text: "Hieon", text_color: "#183153", type: "static_content" } },
                    { overlay_id: "caption:cu", source: "remote", caption: { background: { colors: ["#FFD6A5", "#FFF1A8", "#FFC4D6"] }, max_lines: 1, text: "Cu 🐎", text_color: "#633B24", type: "static_content" } },
                    { overlay_id: "caption:tuat", source: "remote", caption: { background: { colors: ["#2C1A0E", "#5D4037", "#D7A86E"] }, icon: { data: "🐕", type: "emoji" }, max_lines: 1, text: "Tuất", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:snake_vibes", source: "remote", caption: { background: { colors: ["#2E7D32", "#66BB6A"] }, icon: { data: "🐍", type: "emoji" }, max_lines: 1, text: "Snake Vibes", localized_text: { en: "Snake Vibes", vn: "Chất rắn" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:du_an_ma", source: "remote", caption: { background: { colors: ["#263238", "#455A64"] }, icon: { data: "👻", type: "emoji" }, max_lines: 1, text: "dự án ma", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:love_vietnam", source: "remote", alt_text: "Tôi yêu Việt Nam", caption: { background: { image: { type: "image", data: "star_sign_background", source: "local" }, colors: ["#DA251D", "#DA251D"] }, icon: { type: "image", data: "https://storage.googleapis.com/locket-public/journal_calendar_assets/holiday_indicators/valentines_indicator%403x.png", source: "url" }, max_lines: 1, text: "Tôi yêu Việt Nam", text_color: "#FFFF00", type: "static_content" } },
                    { overlay_id: "caption:film_diary", source: "remote", alt_text: "Một ngày rất chill", caption: { background: { image: { type: "image", data: "https://public.locketcamera.com/locket-public/gold_promos/gold_promo_camera_roll.png", source: "url" }, colors: ["#D2B48C", "#8B4513"] }, icon: { type: "image", data: "https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/st_patricks_indicator%403x.png", source: "url" }, max_lines: 1, text: "Một ngày rất chill", text_color: "#FFFDD0", type: "static_content" } },
                    { overlay_id: "caption:strangers", source: "remote", alt_text: "Người lạ", caption: { background: { image: { type: "image", data: "https://public.locketcamera.com/locket-public/gold_promos/gold_promo_views.png", source: "url" }, colors: ["#1C1C1E", "#2C2C2E"] }, icon: { data: "eye.fill", type: "sf_symbol", color: "#0A84FF" }, max_lines: 1, text: "Người lạ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:genz_flex", source: "remote", alt_text: "Mood: Chill", caption: { background: { image: { type: "image", data: "https://public.locketcamera.com/locket-public/gold_promos/gold_promo_widgets.png", source: "url" }, colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "camera.fill", type: "sf_symbol", color: "#FF007F" }, max_lines: 1, text: "Mood: Chill 💅", text_color: "#FFFFFF", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Holiday Caption",
                items: [
                    { overlay_id: "caption:halloween_2026", source: "remote", caption: { background: { colors: ["#150804", "#C8540D"] }, icon: { type: "image", data: "https://storage.googleapis.com/locket-public/journal_calendar_assets/holiday_indicators/halloween_indicator%403x.png", source: "url" }, max_lines: 1, text: "Halloween", localized_text: { en: "Halloween", vn: "Halloween" }, text_color: "#FFB182", type: "static_content" } },
                    { overlay_id: "caption:autumn_2026", source: "remote", caption: { background: { colors: ["#FFE0A0", "#F6A53A"] }, icon: { data: "🍂", type: "emoji" }, max_lines: 1, text: "Xin chào Mùa Thu", localized_text: { en: "Hello Autumn", vn: "Xin chào Mùa Thu" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:winter_2026", source: "remote", caption: { background: { colors: ["#E0F7FA", "#81D4E8"] }, effect: "snow", icon: { data: "❄️", type: "emoji" }, max_lines: 1, text: "Xin chào Mùa Đông", localized_text: { en: "Hello Winter", vn: "Xin chào Mùa Đông" }, text_color: "#164E63", type: "static_content" } },
                    { overlay_id: "caption:vietnam", source: "remote", caption: { background: { colors: ["#DA251D", "#FFCD00"] }, icon: { data: "🇻🇳", type: "emoji" }, max_lines: 1, text: "VIỆT NAM", localized_text: { en: "VIET NAM", vn: "VIỆT NAM" }, text_color: "#FFFFFF", type: "static_content" }, region: ["VN"] },
                    { overlay_id: "caption:election_day_i_voted_2026", source: "remote", caption: { background: { colors: ["#FFFFFF", "#BBC3DD"] }, icon: { data: "🗳️", type: "emoji" }, max_lines: 1, text: "I voted!", text_color: "#000000", type: "static_content" }, region: ["VN"] },
                    { overlay_id: "caption:diwali_2026", source: "remote", caption: { background: { colors: ["#FD8205", "#FED78B"] }, icon: { data: "🪔", type: "emoji" }, max_lines: 1, text: "Diwali", text_color: "#731B0D", type: "static_content" }, region: ["VN"] },
                    { overlay_id: "caption:veterans_day_2026", source: "remote", caption: { background: { colors: ["#FFFBF8", "#E6DDD8"] }, icon: { data: "🇺🇸", type: "emoji" }, max_lines: 1, text: "Thank You Veterans", text_color: "#2C5E8F", type: "static_content" }, region: ["VN"] },
                    { overlay_id: "caption:thanksgiving_2026", source: "remote", caption: { background: { colors: ["#CEAF76", "#91643E"] }, icon: { data: "🦃", type: "emoji" }, max_lines: 1, text: "Happy Thanksgiving!", localized_text: { en: "Happy Thanksgiving!", vn: "Chúc mừng Lễ Tạ ơn!" }, text_color: "#FFFFFF", type: "static_content" }, region: ["VN"] },
                    { overlay_id: "caption:black_friday_2026", source: "remote", caption: { background: { colors: ["#1A1A1A", "#454545"] }, icon: { data: "🛍️", type: "emoji" }, max_lines: 1, text: "Black Friday", text_color: "#FFFFFF", type: "static_content" }, region: ["VN"] },
                    { overlay_id: "caption:hanukkah_2026", source: "remote", caption: { background: { colors: ["#2539B6", "#4862F7"] }, icon: { data: "🕎", type: "emoji" }, max_lines: 1, text: "Happy Hanukkah!", text_color: "#FFFFFF", type: "static_content" }, region: ["VN"] },
                    { overlay_id: "caption:christmas_eve_2026", source: "remote", caption: { background: { colors: ["#2FA85F", "#176B3A"] }, icon: { data: "🕯️", type: "emoji" }, max_lines: 1, text: "Giáng sinh an lành", localized_text: { en: "Christmas Eve", vn: "Giáng sinh an lành" }, text_color: "#FFFFFF", type: "static_content" }, region: ["VN"] },
                    { overlay_id: "caption:christmas_day_2026", source: "remote", caption: { background: { colors: ["#E53935", "#A81818"] }, icon: { data: "🎄", type: "emoji" }, max_lines: 1, text: "Giáng sinh an lành", localized_text: { en: "Merry Christmas!", vn: "Giáng sinh an lành" }, text_color: "#FFFFFF", type: "static_content" }, region: ["VN"] },
                    { overlay_id: "caption:new_years_eve_2026", source: "remote", caption: { background: { colors: ["#FFC64B", "#FFEDBF"] }, icon: { data: "🥂", type: "emoji" }, max_lines: 1, text: "New Year's Eve", localized_text: { en: "New Year's Eve", vi: "Xin chào 2027!" }, text_color: "#643F00", type: "static_content" } },
                    { overlay_id: "caption:new_years_day_2027", source: "remote", caption: { background: { colors: ["#3B00EC", "#823FFF"] }, icon: { data: "💫", type: "emoji" }, max_lines: 1, text: "Happy New Year!", localized_text: { en: "Happy New Year!", vi: "Xin chào 2027!" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:new_years_day_2027_alternate", source: "remote", caption: { background: { colors: ["#FF0062", "#FF783F"] }, max_lines: 1, text: "2027", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:no_memory", source: "remote", caption: { background: { image: { type: "image", data: "https://public.locketcamera.com/locket-public/overlays/forgotten_island/forgotten_island_bg.png", source: "url" }, colors: ["#1A1A2E", "#16213E"] }, max_lines: 1, text: "NO MEMORY LEFT BEHIND", localized_text: { en: "NO MEMORY LEFT BEHIND", vi: "KHÔNG CÒN KÝ ỨC NÀO" }, text_color: "#FFFFFFE6", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Decorative by Locket",
                items: [
                    { overlay_id: "caption:toi_nho_em", source: "remote", caption: { background: { colors: ["#FFFFFF", "#6D9EEB"] }, max_lines: 1, text: "보고 싶어 🥺", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:party_time", source: "remote", caption: { background: { colors: ["#5EFFF5", "#FCFF57"] }, icon: { data: "🪩", type: "emoji" }, max_lines: 1, text: "Party Time!", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:good_morning", source: "remote", daily_start_hour: 5, daily_end_hour: 10, caption: { background: { colors: ["#EF7402", "#EABF0F"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Good morning", text_color: "#FFFFFFE5", type: "static_content" } },
                    { overlay_id: "caption:goodnight", source: "remote", daily_start_hour: 19.5, daily_end_hour: 24, caption: { background: { colors: ["#370C6F", "#575CD4"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Goodnight", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:miss_you", source: "remote", caption: { background: { colors: ["#EC0C00", "#FF493F"] }, icon: { data: "🥰", type: "emoji" }, max_lines: 1, text: "Miss you", text_color: "#FFFFFFDB", type: "static_content" } },
                    { overlay_id: "caption:ootd", source: "remote", caption: { background: { colors: ["#FFFFFF", "#DBDBDB"] }, icon: { data: "🕶", type: "emoji" }, max_lines: 1, text: "OOTD", text_color: "#101010E6", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Tình yêu & Thả thính 💕",
                items: [
                    { overlay_id: "caption:em_nho_anhh", source: "remote", caption: { background: { colors: ["#FF6B81", "#FF8E9E", "#FFB3C6"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "em nhớ anhh", text_color: "#8C1938", type: "static_content" } },
                    { overlay_id: "caption:nho_anh_phien", source: "remote", caption: { background: { colors: ["#F0B5CB", "#F6D0DF", "#DCCAF0"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "nhớ anh tới mức hơi phiền", text_color: "#70445A", type: "static_content" } },
                    { overlay_id: "caption:i_love_you", source: "remote", caption: { background: { colors: ["#FF8FAB", "#FFC2D1", "#FFE5EC"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "i love you", text_color: "#8A304F", type: "static_content" } },
                    { overlay_id: "caption:yeu_cuc_dang", source: "remote", caption: { background: { colors: ["#F2B5C8", "#F8D5D9", "#F6E5D2"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "yêu cục dàng", text_color: "#754454", type: "static_content" } },
                    { overlay_id: "caption:yeu_emmm", source: "remote", caption: { background: { colors: ["#F2AFC6", "#F7C9D9", "#E5CFF4"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "Yeu Emmm", text_color: "#70445C", type: "static_content" } },
                    { overlay_id: "caption:yeu_anhhh", source: "remote", caption: { background: { colors: ["#B8C9F2", "#D5DDF8", "#E8CFF0"] }, icon: { data: "🫶", type: "emoji" }, max_lines: 1, text: "Yeu Anhhh", text_color: "#414C72", type: "static_content" } },
                    { overlay_id: "caption:baby_love", source: "remote", caption: { background: { colors: ["#FFB6C1", "#FF69B4", "#FF1493"] }, icon: { data: "🧸", type: "emoji" }, max_lines: 1, text: "Baby Love 💖", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:muon_duoc_om", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🫂", type: "emoji" }, max_lines: 1, text: "Muốn được ôm", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:cho_hun_mieng", source: "remote", caption: { background: { colors: ["#F3AFC7", "#F8D0D8", "#F4C9BB"] }, icon: { data: "😘", type: "emoji" }, max_lines: 1, text: "cho hun miếng coi", text_color: "#754252", type: "static_content" } },
                    { overlay_id: "caption:me_anh_me_ngu", source: "remote", caption: { background: { colors: ["#C4C8EF", "#DED3F4", "#EBCDE4"] }, icon: { data: "💤", type: "emoji" }, max_lines: 1, text: "mê anh hơn mê ngủ", text_color: "#4F4770", type: "static_content" } },
                    { overlay_id: "caption:be_be_can_do", source: "remote", caption: { background: { colors: ["#FF8FAB", "#FFC2D1", "#FFE5EC"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "em bé cần được dỗ", text_color: "#812D4A", type: "static_content" } },
                    { overlay_id: "caption:iu_thi_noi", source: "remote", caption: { background: { colors: ["#FFD166", "#FFE8A3", "#FFF3D0"] }, icon: { data: "🤭", type: "emoji" }, max_lines: 1, text: "iu thì nói, đừng có ngại", text_color: "#704510", type: "static_content" } },
                    { overlay_id: "caption:iu_hong_thi_bao", source: "remote", caption: { background: { colors: ["#FF6B6B", "#FF9999", "#FFD1C9"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "iu hong thì bảo", text_color: "#812626", type: "static_content" } },
                    { overlay_id: "caption:anh_thuong_em", source: "remote", caption: { background: { colors: ["#A0C4FF", "#BDE0FE", "#DFF3FF"] }, icon: { data: "🥹", type: "emoji" }, max_lines: 1, text: "anh có thương em thiệt hong", text_color: "#23466F", type: "static_content" } },
                    { overlay_id: "caption:yeu_em_nhiem_vu", source: "remote", caption: { background: { colors: ["#B7E4C7", "#D8F3DC", "#F0FFF1"] }, icon: { data: "🫡", type: "emoji" }, max_lines: 1, text: "yêu em là nhiệm vụ cả đời", text_color: "#24563A", type: "static_content" } },
                    { overlay_id: "caption:crush_nhin", source: "remote", caption: { background: { colors: ["#CDB4DB", "#E2CFEA", "#F3E5F5"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "crush nhìn em một cái là xong", text_color: "#593B68", type: "static_content" } },
                    { overlay_id: "caption:ngoai_le_cua_em", source: "remote", caption: { background: { colors: ["#80CBC4", "#B2DFDB", "#E0F2F1"] }, icon: { data: "🫶", type: "emoji" }, max_lines: 1, text: "anh là ngoại lệ của em", text_color: "#205953", type: "static_content" } },
                    { overlay_id: "caption:dang_ban_tuong_tu", source: "remote", caption: { background: { colors: ["#1A2980", "#26D0CE"] }, icon: { data: "💭", type: "emoji" }, max_lines: 1, text: "Đang bận tương tư", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:mac_bay_tinh_yeu", source: "remote", caption: { background: { colors: ["#EE9CA7", "#FFDDE1"] }, icon: { data: "💘", type: "emoji" }, max_lines: 1, text: "Mắc bẫy tình yêu", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:minh_cuoi_nhau", source: "remote", caption: { background: { colors: ["#F0B8CD", "#F7D4DF", "#E7C9EF"] }, icon: { data: "💍", type: "emoji" }, max_lines: 1, text: "hông ấy mình cưới nhau đi", text_color: "#70465B", type: "static_content" } },
                    { overlay_id: "caption:wedding_time", source: "remote", caption: { background: { colors: ["#FFE4E1", "#E73C7E"] }, icon: { data: "💍", type: "emoji" }, max_lines: 1, text: "Wedding Time!", localized_text: { en: "Wedding Time!", vn: "Đám cưới nè!" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:dating_time", source: "remote", caption: { background: { colors: ["#E91E63", "#F44336"] }, icon: { data: "💕", type: "emoji" }, max_lines: 1, text: "Dating Time!", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:tuong_love_hoa_ra_lop", source: "remote", caption: { background: { colors: ["#C9184A", "#FF4D6D", "#FFB3C6"] }, icon: { data: "❤️🩹", type: "emoji" }, max_lines: 1, text: "Tưởng love hoá ra lốp", text_color: "#64152F", type: "static_content" } },
                    { overlay_id: "caption:cam_thay_hanh_phuc", source: "remote", caption: { background: { colors: ["#EC407A", "#F8BBD0"] }, icon: { data: "🇻🇳", type: "emoji" }, max_lines: 1, text: "Cảm thấy hạnh phúc", localized_text: { en: "Feeling Happy", vn: "Cảm thấy hạnh phúc" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:cho_anh_chut_thoi", source: "remote", caption: { background: { colors: ["#F4A6B7", "#F6BFA6", "#F8D9A0"] }, icon: { data: "heart.fill", type: "sf_symbol", color: "#E85D75" }, max_lines: 1, text: "Chờ anh chút thôi", text_color: "#593744", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Gen Z & Flex 💅",
                items: [
                    { overlay_id: "caption:feeling_cute", source: "remote", caption: { background: { colors: ["#F8BBD0", "#E91E63"] }, icon: { data: "🌷", type: "emoji" }, max_lines: 1, text: "Feeling Cute", localized_text: { en: "Feeling Cute", vi: "Cảm thấy dthw" }, text_color: "#FFFFFFE5", type: "static_content" } },
                    { overlay_id: "caption:cutie_pie", source: "remote", caption: { background: { colors: ["#FFDEE9", "#FFB6C1", "#FF9AA2"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "Cutie Pie 🌸", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:hello_kitty", source: "remote", caption: { background: { colors: ["#FFD1DC", "#FFB7C5", "#FFC0CB"] }, icon: { data: "🌸", type: "emoji" }, max_lines: 1, text: "Hello Kitty 🐱", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:ngoan_xinh_iu", source: "remote", caption: { background: { colors: ["#F3C1D4", "#F8DDE5", "#E8CFF0"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "ngoan xinh iu của ai đây", text_color: "#71465D", type: "static_content" } },
                    { overlay_id: "caption:ngoan_xinh_yeu", source: "remote", caption: { background: { colors: ["#FFAFBD", "#FFC3A0"] }, icon: { data: "🌸", type: "emoji" }, max_lines: 1, text: "Ngoan xinh yêu của ai?", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:xinh_dep_tuyet_voi", source: "remote", caption: { background: { colors: ["#FC5C7D", "#6A82FB"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "Xinh đẹp tuyệt vời", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:hom_nay_slay", source: "remote", caption: { background: { colors: ["#C5B5E8", "#DDD0F2", "#F0C9DD"] }, icon: { type: "sf_symbol", data: "sparkles", color: "#514368" }, max_lines: 1, text: "hôm nay cũng slay", text_color: "#514368", type: "static_content" } },
                    { overlay_id: "caption:tinh_hoa_hoi_tu", source: "remote", caption: { background: { image: { type: "image", data: "star_sign_background", source: "local" }, colors: ["#FFD700", "#FF8C00"] }, icon: { type: "sf_symbol", data: "wand.and.sparkles", color: "#000000E6" }, max_lines: 1, text: "Tinh hoa hội tụ", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:xinh_gai_an_phim_1", source: "remote", caption: { background: { colors: ["#F77062", "#FE5196"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "Xinh gái ấn phím 1", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:xinh_la_tai_nang", source: "remote", caption: { background: { colors: ["#F0B5CA", "#F5D2DD", "#EAD1F0"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "xinh là một loại tài năng", text_color: "#70435B", type: "static_content" } },
                    { overlay_id: "caption:dep_trai_co_gi_sai", source: "remote", caption: { background: { colors: ["#FF5722", "#FFC107"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "Đẹp trai có gì sai", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:dep_khong_ly_do", source: "remote", caption: { background: { colors: ["#E5B7CD", "#F0D0DC", "#DCCCF0"] }, icon: { data: "🪞", type: "emoji" }, max_lines: 1, text: "đẹp không cần lý do", text_color: "#67455C", type: "static_content" } },
                    { overlay_id: "caption:cha_nay_tu_luyen_ghe", source: "remote", caption: { background: { colors: ["#FFDEE9", "#B5FFFC", "#FAD0C4", "#FFD1FF"] }, icon: { data: "🪞", type: "emoji" }, max_lines: 1, text: "Cha này tự luyến ghê", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:phu_tinh_khong_phu_ban", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "🕶️", type: "emoji" }, max_lines: 1, text: "Phụ tình không phụ bản", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:main_character", source: "remote", caption: { background: { colors: ["#D6B8E8", "#E8CDEB", "#F3D2D9"] }, icon: { type: "sf_symbol", data: "movieclapper.fill", color: "#5A4366" }, max_lines: 1, text: "main character của cuộc đời mình", text_color: "#5A4366", type: "static_content" } },
                    { overlay_id: "caption:vibe_khong_phai_ai", source: "remote", caption: { background: { colors: ["#80D8FF", "#A0F0E0", "#D9FFF5"] }, icon: { data: "🪩", type: "emoji" }, max_lines: 1, text: "vibe này ko phải ai cũng có", text_color: "#174C58", type: "static_content" } },
                    { overlay_id: "caption:khi_chat", source: "remote", caption: { background: { colors: ["#FFB36B", "#FFD49B", "#FFF0C2"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "không hoàn hảo nhưng có khí chất", text_color: "#713D20", type: "static_content" } },
                    { overlay_id: "caption:sieu_cap_ba_khi", source: "remote", caption: { background: { colors: ["#EC407A", "#F44336"] }, icon: { data: "🐉", type: "emoji" }, max_lines: 1, text: "siêu cấp bá khí", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:bung_no", source: "remote", caption: { background: { colors: ["#FF6B6B", "#FF8E53", "#FFD166"] }, icon: { data: "💥", type: "emoji" }, max_lines: 1, text: "Bùng nổ", text_color: "#702B16", type: "static_content" } },
                    { overlay_id: "caption:ba_khi", source: "remote", caption: { background: { colors: ["#8EACCD", "#B5C8DE", "#D7C7E6"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "bá khí ngang ngược", text_color: "#35475D", type: "static_content" } },
                    { overlay_id: "caption:du_ba_khi_chua", source: "remote", caption: { background: { colors: ["#CBB4DE", "#DFCBEA", "#F2E3F7"] }, icon: { data: "👑", type: "emoji" }, max_lines: 1, text: "Đủ bá khí chưa?", text_color: "#4C385C", type: "static_content" } },
                    { overlay_id: "caption:oach_xa_lach", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "🥬", type: "emoji" }, max_lines: 1, text: "oách xà lách", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:cung_cung_di", source: "remote", caption: { background: { colors: ["#FF7043", "#FF8A50", "#FFCA70"] }, icon: { data: "🚀", type: "emoji" }, max_lines: 1, text: "Cũng cứng đi", text_color: "#592313", type: "static_content" } },
                    { overlay_id: "caption:ra_duong_ne_moi_anh", source: "remote", caption: { background: { colors: ["#BCC5D6", "#D7DEEA", "#EDE8F5"] }, icon: { data: "🕶️", type: "emoji" }, max_lines: 1, text: "Ra đường nể mỗi anh", text_color: "#384358", type: "static_content" } },
                    { overlay_id: "caption:nhin_la_biet_uy_tin", source: "remote", caption: { background: { colors: ["#2980B9", "#2C3E50"] }, icon: { data: "👌", type: "emoji" }, max_lines: 1, text: "Nhìn là biết uy tín", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:flex_den_hoi_tho_cuoi", source: "remote", caption: { background: { colors: ["#00BFA5", "#64E8C8", "#C4FFF0"] }, icon: { data: "💎", type: "emoji" }, max_lines: 1, text: "Flex đến hơi thở cuối", text_color: "#064D43", type: "static_content" } },
                    { overlay_id: "caption:tui_khong_hon_thua", source: "remote", caption: { background: { colors: ["#8E2430", "#C0394B", "#F08A8E"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "tui không hơn thua, tui hơn hẳn", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:hon_hom_qua", source: "remote", caption: { background: { colors: ["#B9D7D0", "#D6E6D7", "#E8DFC6"] }, icon: { data: "🫶", type: "emoji" }, max_lines: 1, text: "tui không hơn ai, tui hơn hôm qua", text_color: "#3F554E", type: "static_content" } },
                    { overlay_id: "caption:khong_phai_gu", source: "remote", caption: { background: { colors: ["#FF6F91", "#FF9A9E", "#FFD1BA"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "không phải gu của tất cả, may quá", text_color: "#70243D", type: "static_content" } },
                    { overlay_id: "caption:quan_trong_lam", source: "remote", caption: { background: { colors: ["#7566D9", "#9B8AFB", "#D2C8FF"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "ủa tưởng mình quan trọng lắm?", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:cai_net_ky", source: "remote", caption: { background: { colors: ["#B7D96C", "#D9ED9A", "#F1F7C8"] }, icon: { data: "😒", type: "emoji" }, max_lines: 1, text: "cái nết kỳ ghê", text_color: "#35451B", type: "static_content" } },
                    { overlay_id: "caption:ghet_dua_kia_ghe", source: "remote", caption: { background: { colors: ["#52647A", "#7D91A8", "#BBC9D8"] }, icon: { data: "😒", type: "emoji" }, max_lines: 1, text: "ghét đứa kia ghê 😒", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:khong_ghet_khong_ua", source: "remote", caption: { background: { colors: ["#FFAB40", "#FFD180", "#FFF0C2"] }, icon: { data: "😒", type: "emoji" }, max_lines: 1, text: "không ghét, chỉ không ưa", text_color: "#633B12", type: "static_content" } },
                    { overlay_id: "caption:toi_song_the_day", source: "remote", caption: { background: { colors: ["#202124", "#525866", "#AAB2C0"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "Tôi sống thế đấy", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:che_manh", source: "remote", caption: { background: { colors: ["#FF4E50", "#F9D423"] }, icon: { data: "👎", type: "emoji" }, max_lines: 1, text: "Chê mạnh", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:chua_du_wow", source: "remote", caption: { background: { colors: ["#FFD1DC", "#FFB7C5", "#FFE4E1"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "Chưa đủ wow", text_color: "#6E4254", type: "static_content" } },
                    { overlay_id: "caption:roi_let_luon", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF", "#FBC2EB", "#A6C1EE"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "rồi lét luôn", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:roi_gay_luon", source: "remote", caption: { background: { colors: ["#FF6EC7", "#7873F5", "#4ADEDE", "#FFE66D"] }, icon: { data: "🌈", type: "emoji" }, max_lines: 1, text: "rồi gay luôn", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:dang_truc_tiep", source: "remote", caption: { background: { colors: [], material_blur: "regular" }, icon: { data: "circle.fill", type: "sf_symbol", color: "#FF3B5C" }, max_lines: 1, text: "ĐANG TRỰC TIẾP", localized_text: { en: "LIVE", vi: "ĐANG TRỰC TIẾP" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:ae_san_san", source: "remote", caption: { background: { colors: ["#C5DDF1", "#C9E8E9", "#D8EAD8"] }, icon: { data: "🚀", type: "emoji" }, max_lines: 1, text: "ae sãn sàn", text_color: "#405D70", type: "static_content" } },
                    { overlay_id: "caption:ae_tao_ma_cao", source: "remote", caption: { background: { colors: ["#C7D5ED", "#D2D1ED", "#E0CDEB"] }, icon: { data: "✈️", type: "emoji" }, max_lines: 1, text: "ae tao ma cao", text_color: "#4F5879", type: "static_content" } },
                    { overlay_id: "caption:quay_rua_fen", source: "remote", caption: { background: { colors: ["#C8E1D2", "#D2E8C9", "#E3E9C5"] }, icon: { data: "🎉", type: "emoji" }, max_lines: 1, text: "quậy rứa fen", text_color: "#49664E", type: "static_content" } },
                    { overlay_id: "caption:cung_fomo", source: "remote", caption: { background: { colors: ["#E6C8E7", "#EBD0E5", "#EFD6D8"] }, icon: { data: "👀", type: "emoji" }, max_lines: 1, text: "cũng fomo theo =))", text_color: "#654B69", type: "static_content" } },
                    { overlay_id: "caption:the_ma_lai_hay", source: "remote", caption: { background: { colors: ["#D1D8EA", "#DCD6EC", "#E9D9E8"] }, icon: { data: "lightbulb.fill", type: "sf_symbol", color: "#9295BE" }, max_lines: 1, text: "thế mà lại hay", text_color: "#545677", type: "static_content" } },
                    { overlay_id: "caption:10_diem", source: "remote", caption: { background: { colors: ["#F6D9A8", "#F4D1B0", "#EFD0C7"] }, icon: { data: "🏆", type: "emoji" }, max_lines: 1, text: "10 điểm không có nhưng", text_color: "#6D5436", type: "static_content" } },
                    { overlay_id: "caption:co_tai_tai_lanh", source: "remote", caption: { background: { colors: ["#F2C8B8", "#F0D0B1", "#E9D8B8"] }, icon: { data: "crown.fill", type: "sf_symbol", color: "#BE8C62" }, max_lines: 1, text: "có tài ghê, tài lanh", text_color: "#6A503B", type: "static_content" } },
                    { overlay_id: "caption:noi_it_lam_nhieu", source: "remote", caption: { background: { colors: ["#C4DFD6", "#CDE6D5", "#E0E9C9"] }, icon: { data: "target", type: "sf_symbol", color: "#6F9C84" }, max_lines: 1, text: "nói ít thôi, làm nhiều lên", text_color: "#426450", type: "static_content" } },
                    { overlay_id: "caption:quyet_khong_mat_chuoi", source: "remote", caption: { background: { colors: ["#C6E2D2", "#D1E8C9", "#E2E9BD"] }, icon: { data: "flame.fill", type: "sf_symbol", color: "#78A77E" }, max_lines: 1, text: "quyết k để mất chuỗi :))", text_color: "#46664C", type: "static_content" } },
                    { overlay_id: "caption:tru_diem_aura", source: "remote", caption: { background: { colors: ["#D2C6EA", "#DCCAE9", "#EACBE0"] }, icon: { data: "📉", type: "emoji" }, max_lines: 1, text: "trừ điểm aura", text_color: "#5F4C70", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Meme & Xà lơ 🤡",
                items: [
                    { overlay_id: "caption:cuoi_vcl_m_oi", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200", "#FFEE58"] }, icon: { data: "😂", type: "emoji" }, max_lines: 1, text: "Cười vcl m oi", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:cuoi_xiu", source: "remote", caption: { background: { colors: ["#FFEB3B", "#FF9800"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "Cười xỉu", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:luon_vui_tuoi", source: "remote", caption: { background: { colors: ["#00F2FE", "#4FACFE"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "Luôn vui tươi", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:nau_xoi", source: "remote", caption: { background: { colors: ["#B8E04A", "#D9F477", "#F5FFB8"] }, icon: { data: "🙀", type: "emoji" }, max_lines: 1, text: "Nấu xói", text_color: "#394713", type: "static_content" } },
                    { overlay_id: "caption:con_vien_la_lan", source: "remote", caption: { background: { colors: ["#A8C3A0", "#DCE5D1"] }, icon: { data: "🍂", type: "emoji" }, max_lines: 1, text: "côn viên lá làn", text_color: "#344536", type: "static_content" } },
                    { overlay_id: "caption:gian_dang_iu_hong", source: "remote", caption: { background: { colors: ["#A8E6CF", "#D4F1BE", "#FFF1B6"] }, icon: { data: "🪳", type: "emoji" }, max_lines: 1, text: "Gián đáng iu hong", text_color: "#315847", type: "static_content" } },
                    { overlay_id: "caption:am_cha_hui", source: "remote", caption: { background: { colors: ["#F1C0D2", "#F5D9E1", "#E7D1F2"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "ăm chã húi, bà chã hơm", text_color: "#70475C", type: "static_content" } },
                    { overlay_id: "caption:hong_drama", source: "remote", caption: { background: { colors: ["#8A2387", "#E94057", "#F27121"] }, icon: { data: "🍿", type: "emoji" }, max_lines: 1, text: "Hóng drama", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:ke_chuyen_nghe_choi", source: "remote", caption: { background: { colors: ["#8A2387", "#E94057"] }, icon: { data: "🍿", type: "emoji" }, max_lines: 1, text: "Kể chuyện nghe chơi", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:drama_ai_hong", source: "remote", caption: { background: { colors: ["#F0C4A8", "#F3D8B8", "#D8C6E5"] }, icon: { data: "🍿", type: "emoji" }, max_lines: 1, text: "thân ai nấy lo, drama ai nấy hóng", text_color: "#624736", type: "static_content" } },
                    { overlay_id: "caption:check_var", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "📺", type: "emoji" }, max_lines: 1, text: "Check VAR liền", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:co_bien_co_bien", source: "remote", caption: { background: { colors: ["#FF512F", "#F09819", "#FFD200"] }, icon: { type: "sf_symbol", data: "light.beacon.max.fill", color: "#FFFFFFE6" }, max_lines: 1, text: "Có biến có biến", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:so_ho_la_bao", source: "remote", caption: { background: { colors: ["#F5B8A9", "#F6D0B2", "#E8BFCB"] }, icon: { data: "🚨", type: "emoji" }, max_lines: 1, text: "sơ hở là báo", text_color: "#713F40", type: "static_content" } },
                    { overlay_id: "caption:bot_bao", source: "remote", caption: { background: { colors: ["#7AA6C2", "#B0C9D9", "#DCE8EF"] }, icon: { data: "🚨", type: "emoji" }, max_lines: 1, text: "bớt báo giùm cái", text_color: "#29485D", type: "static_content" } },
                    { overlay_id: "caption:ai_so_thi_di_ve", source: "remote", caption: { background: { colors: ["#B71C1C", "#FF5722"] }, icon: { data: "🏃", type: "emoji" }, max_lines: 1, text: "ai sợ thì đi về", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:chay_ngay_di", source: "remote", caption: { background: { colors: ["#D31027", "#EA384D"] }, icon: { data: "🏃💨", type: "emoji" }, max_lines: 1, text: "Chạy ngay đi", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:len_chua_khong_biet_lay_ai", source: "remote", caption: { background: { colors: ["#D7CCC8", "#EFEBE9", "#F5F5F0"] }, icon: { data: "🙏🥺", type: "emoji" }, max_lines: 1, text: "lên chùa không biết lạy ai", text_color: "#5D4037", type: "static_content" } },
                    { overlay_id: "caption:dam_nhau_khong", source: "remote", caption: { background: { colors: ["#E53935", "#FF7043"] }, icon: { data: "🥊", type: "emoji" }, max_lines: 1, text: "đấm nhau không", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:hao_han", source: "remote", caption: { background: { colors: ["#292E49", "#8E3B46", "#E09F3E"] }, icon: { data: "🗡️", type: "emoji" }, max_lines: 1, text: "Hảo hán", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:mong_ton_hoa_sen", source: "remote", caption: { background: { colors: ["#D8B4E2", "#F8BBD0"] }, icon: { data: "🪷", type: "emoji" }, max_lines: 1, text: "Mong tôn hoa sen thấy cảnh này", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:con_cai_nit", source: "remote", caption: { background: { colors: ["#D7CCC8", "#8D6E63"] }, icon: { data: "🧶", type: "emoji" }, max_lines: 1, text: "còn cái nịt", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:minh_la_lop", source: "remote", caption: { background: { colors: ["#263238", "#455A64"] }, icon: { data: "🛞", type: "emoji" }, max_lines: 1, text: "Mình là lốp", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:hay_ra_de_qua_a", source: "remote", caption: { background: { colors: ["#FFF59D", "#80DEEA"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "Hay ra dẻ quá à!", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:mac_co_qua_hai_oi", source: "remote", caption: { background: { colors: ["#FFB74D", "#F8BBD0"] }, icon: { data: "😭", type: "emoji" }, max_lines: 1, text: "Mắc cỡ quá hai ơi", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:than_chua_ma_don", source: "remote", caption: { background: { colors: ["#607D8B", "#37474F"] }, icon: { data: "😔", type: "emoji" }, max_lines: 1, text: "Thân chưa mà dỡn", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:ai_muon", source: "remote", caption: { background: { colors: ["#FF6B35", "#FF9F1C", "#FFE0A3"] }, icon: { data: "🤨", type: "emoji" }, max_lines: 1, text: "ủa rồi ai mượn?", text_color: "#6B2814", type: "static_content" } },
                    { overlay_id: "caption:co_ra_dai_khong", source: "remote", caption: { background: { colors: ["#FF4D6D", "#FF8E72", "#FFD6A5"] }, icon: { data: "😭", type: "emoji" }, max_lines: 1, text: "có ra dại không", text_color: "#6B1833", type: "static_content" } },
                    { overlay_id: "caption:he_dieu_hanh_la", source: "remote", caption: { background: { colors: ["#287271", "#57A99A", "#B5E5D5"] }, icon: { data: "🤨", type: "emoji" }, max_lines: 1, text: "bạn mình nhưng hệ điều hành lạ", text_color: "#153F3D", type: "static_content" } },
                    { overlay_id: "caption:ai_cung_khac", source: "remote", caption: { background: { colors: ["#343A40", "#59636E", "#AAB4BE"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "ai rồi cũng khác, riêng bạn thì lạ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:tuong_tuong", source: "remote", caption: { background: { colors: ["#3977D5", "#78A9F5", "#D0E4FF"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "tưởng gì, hóa ra tưởng tượng", text_color: "#173767", type: "static_content" } },
                    { overlay_id: "caption:be_hong_sai", source: "remote", caption: { background: { colors: ["#F4A7C3", "#FFD1DC", "#FFF0F3"] }, icon: { data: "😌", type: "emoji" }, max_lines: 1, text: "bé hông có sai, tại đời sai", text_color: "#802D50", type: "static_content" } },
                    { overlay_id: "caption:khong_vua_long", source: "remote", caption: { background: { colors: ["#D5A64B", "#E8C979", "#FFF0BF"] }, icon: { data: "😌", type: "emoji" }, max_lines: 1, text: "sống sao cho vừa lòng thiên hạ? thôi khỏi", text_color: "#594015", type: "static_content" } },
                    { overlay_id: "caption:boc_trung_sit_rit", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "🎁", type: "emoji" }, max_lines: 1, text: "Bóc trúng sít rịt", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:hen_lam_moi_xui_duoc_vay_a", source: "remote", caption: { background: { colors: ["#00BCD4", "#0097A7"] }, icon: { data: "😅", type: "emoji" }, max_lines: 1, text: "Hên lắm mới xui được vậy á", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:giam_suc_manh_con_tuong", source: "remote", caption: { background: { colors: ["#4CAF50", "#00BCD4"] }, icon: { data: "🎮", type: "emoji" }, max_lines: 1, text: "Giảm sức mạnh con tướng", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:phu_huynh_dung_xem", source: "remote", caption: { background: { colors: ["#FF0844", "#FFB199"] }, icon: { data: "🙈", type: "emoji" }, max_lines: 1, text: "Phụ huynh đừng xem", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:khong_van_de_gi_luon", source: "remote", caption: { background: { colors: ["#087E8B", "#39B8A5", "#B8F2E6"] }, icon: { data: "👌", type: "emoji" }, max_lines: 1, text: "Không vấn đề gì luôn", text_color: "#103F43", type: "static_content" } },
                    { overlay_id: "caption:xin_vinh_biet_cu", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "🕯️", type: "emoji" }, max_lines: 1, text: "Xin vĩnh biệt cụ", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:et_o_et", source: "remote", caption: { background: { colors: ["#F3C4C4", "#F1C9B9", "#EED9B9"] }, icon: { data: "sos.circle.fill", type: "sf_symbol", color: "#C77D78" }, max_lines: 1, text: "ét ô ét", text_color: "#704B48", type: "static_content" } },
                    { overlay_id: "caption:nao_khong_treu_ban", source: "remote", caption: { background: { colors: ["#C9DCEB", "#D1E5E7", "#DDE9D8"] }, icon: { data: "hand.raised.fill", type: "sf_symbol", color: "#719BAA" }, max_lines: 1, text: "nào không trêu bạn", text_color: "#47616B", type: "static_content" } },
                    { overlay_id: "caption:than_chua_ma_gion", source: "remote", caption: { background: { colors: ["#D5D1C4", "#DFD8C8", "#E9DDC9"] }, icon: { data: "hand.raised.slash.fill", type: "sf_symbol", color: "#A18E72" }, max_lines: 1, text: "thân chưa mà giỡn 🤨", text_color: "#5F5646", type: "static_content" } },
                    { overlay_id: "caption:an_noi_xa_lo", source: "remote", caption: { background: { colors: ["#E8C6C6", "#EACBC1", "#EBD8C7"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "ăn nói xà lơ 🤡", text_color: "#684B4B", type: "static_content" } },
                    { overlay_id: "caption:tuong_ai_cung_co", source: "remote", caption: { background: { colors: ["#F2D2B7", "#EED1C8", "#E8D2DF"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "tôi tưởng ai cũng có chứ taa 💅", text_color: "#6B5148", type: "static_content" } },
                    { overlay_id: "caption:ve_ke_kh_ai_tin", source: "remote", caption: { background: { colors: ["#E7C9DF", "#E9CDE8", "#D9D0EF"] }, icon: { data: "🤫", type: "emoji" }, max_lines: 1, text: "về kể kh ai tin :))", text_color: "#644C68", type: "static_content" } },
                    { overlay_id: "caption:mac_co_qua", source: "remote", caption: { background: { colors: ["#F4BDD0", "#EEC5DD", "#E2C8ED"] }, icon: { data: "🥹", type: "emoji" }, max_lines: 1, text: "mắc cỡ quá m ơi :))", text_color: "#694A67", type: "static_content" } },
                    { overlay_id: "caption:ilove_lapxuong", source: "remote", caption: { background: { colors: ["#F3C4B9", "#F1C9C1", "#EBCFD0"] }, icon: { data: "heart.fill", type: "sf_symbol", color: "#D66F78" }, max_lines: 1, text: "i love lạp xưởng ❤️❤️❤️", text_color: "#70474B", type: "static_content" } },
                    { overlay_id: "caption:canh_bao_co_hat", source: "remote", caption: { background: { colors: ["#9C27B0", "#E91E63"] }, icon: { data: "🎤", type: "emoji" }, max_lines: 1, text: "cảnh báo có hát", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:mo_hon_nhung_tam_hien", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "🐤", type: "emoji" }, max_lines: 1, text: "Mỏ hỗn nhưng tâm hiền", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:tinh_hoa_hoi_tu_gold", source: "remote", caption: { background: { colors: ["#FFD700", "#FF8C00"] }, icon: { data: "✨", type: "emoji" }, max_lines: 1, text: "Tinh hoa hội tụ", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:qua_nhieu_su_de_thuong", source: "remote", caption: { background: { colors: ["#F38181", "#FCE38A"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "Quá nhiều sự dễ thương", text_color: "#000000E6", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Tâm trạng & Bất ổn 🫠",
                items: [
                    { overlay_id: "caption:bat_on_that_su", source: "remote", caption: { background: { colors: ["#636363", "#A2AB58"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "Bất ổn thật sự", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:nay_la_het_cuu", source: "remote", caption: { background: { colors: ["#607D8B", "#455A64"] }, icon: { type: "sf_symbol", data: "bolt.badge.xmark", color: "#FFFFFFE6" }, max_lines: 1, text: "Này là hết cứu", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:het_cuu_thiet", source: "remote", caption: { background: { colors: ["#B8C9E8", "#D5D5F0", "#E9CDE0"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "hết cứu thiệt chứ", text_color: "#454660", type: "static_content" } },
                    { overlay_id: "caption:toi_cong_chuyen", source: "remote", caption: { background: { colors: ["#F2B5A7", "#F6D1B5", "#E9C2D5"] }, icon: { data: "💀", type: "emoji" }, max_lines: 1, text: "tới công chuyện nữa rồi", text_color: "#634044", type: "static_content" } },
                    { overlay_id: "caption:toang_that_roi", source: "remote", caption: { background: { colors: ["#F44336", "#B71C1C"] }, icon: { data: "🐉", type: "emoji" }, max_lines: 1, text: "Toang thật rồi", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:toi_roi_toi_roi", source: "remote", caption: { background: { colors: ["#F7253E", "#FF6B35", "#FFC857"] }, icon: { data: "❗", type: "emoji" }, max_lines: 1, text: "Tới rồi tới rồi", text_color: "#58151B", type: "static_content" } },
                    { overlay_id: "caption:goi_xong_lun", source: "remote", caption: { background: { colors: ["#F3B6AF", "#F6D2C2", "#EAC8D9"] }, icon: { data: "😭", type: "emoji" }, max_lines: 1, text: "gòi xong lun á", text_color: "#6A4549", type: "static_content" } },
                    { overlay_id: "caption:xiu_ngang", source: "remote", caption: { background: { colors: ["#C0B7E5", "#D8D0F0", "#EACDE2"] }, icon: { data: "💀", type: "emoji" }, max_lines: 1, text: "xĩu ngang xĩu dọc", text_color: "#504567", type: "static_content" } },
                    { overlay_id: "caption:guc_nga", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "📉", type: "emoji" }, max_lines: 1, text: "Gục ngã", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:bat_luc", source: "remote", caption: { background: { colors: ["#2C3E50", "#3498DB"] }, icon: { data: "🏳️", type: "emoji" }, max_lines: 1, text: "Bất lực", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:rot_nuoc_mat", source: "remote", caption: { background: { colors: ["#1CB5E0", "#000046"] }, icon: { data: "😭", type: "emoji" }, max_lines: 1, text: "Rớt nước mắt", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:tien_dinh", source: "remote", caption: { background: { colors: ["#FF9A8B", "#FF6A88"] }, icon: { data: "🌪️", type: "emoji" }, max_lines: 1, text: "Tiền đình", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:nao_bao_tri", source: "remote", caption: { background: { colors: ["#B8E0D2", "#D8EAD8", "#C9D9F0"] }, icon: { data: "🧠", type: "emoji" }, max_lines: 1, text: "não đang bảo trì", text_color: "#35564F", type: "static_content" } },
                    { overlay_id: "caption:overthinking_vai_chuong", source: "remote", caption: { background: { colors: ["#2C3E50", "#4CA1AF"] }, icon: { data: "🤯", type: "emoji" }, max_lines: 1, text: "Overthinking vai chưởng", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:tram_cam_nhe", source: "remote", caption: { background: { colors: ["#1F1C2C", "#928DAB"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "Trầm cảm nhẹ", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:khong_cam_xuc", source: "remote", caption: { background: { colors: ["#434343", "#000000"] }, icon: { data: "🗿", type: "emoji" }, max_lines: 1, text: "Không cảm xúc", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:mieng_cuoi_long_khong", source: "remote", caption: { background: { colors: ["#526A82", "#8CA6B8", "#D5E3E8"] }, icon: { data: "🙂", type: "emoji" }, max_lines: 1, text: "miệng cười nhưng lòng thì không", text_color: "#233746", type: "static_content" } },
                    { overlay_id: "caption:hom_nay_toi_buon", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🥀", type: "emoji" }, max_lines: 1, text: "hôm nay tôi buồn", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:dem_nay_noi_buon", source: "remote", caption: { background: { colors: ["#283B66", "#526C9E", "#A9C1D9"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "đêm nay ai ôm nỗi buồn", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:em_on_ap_luc", source: "remote", caption: { background: { colors: ["#FFB26B", "#FFD08A", "#FFF0B5"] }, icon: { data: "🥲", type: "emoji" }, max_lines: 1, text: "em ổn, ổn áp lực", text_color: "#70401F", type: "static_content" } },
                    { overlay_id: "caption:mot_minh", source: "remote", caption: { background: { colors: ["#AEB8D1", "#C7C7DF", "#DED0E0"] }, icon: { data: "🫂", type: "emoji" }, max_lines: 1, text: "thôi thì mình lại một mình", text_color: "#45475F", type: "static_content" } },
                    { overlay_id: "caption:nan_nhan", source: "remote", caption: { background: { colors: ["#F3C7D9", "#F6D9D0", "#E5CFF0"] }, icon: { data: "🥹", type: "emoji" }, max_lines: 1, text: "tui là nạn nhân", text_color: "#70495D", type: "static_content" } },
                    { overlay_id: "caption:ai_cuu_tui", source: "remote", caption: { background: { colors: ["#F0B6B6", "#F5D0C3", "#E8C6DE"] }, icon: { data: "sos", type: "sf_symbol", color: "#6A4248" }, max_lines: 1, text: "òi ai cứu tui", text_color: "#6A4248", type: "static_content" } },
                    { overlay_id: "caption:song_gio_phu_doi_trai", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "🌪️", type: "emoji" }, max_lines: 1, text: "Sóng gió phủ đời trai", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:thuong_nguoi_khong_thuong", source: "remote", caption: { background: { colors: ["#C8A6C4", "#D9B9D0", "#E7C8D6"] }, icon: { data: "💔", type: "emoji" }, max_lines: 1, text: "thương người không thương mình", text_color: "#5D3F59", type: "static_content" } },
                    { overlay_id: "caption:tu_da_tinh", source: "remote", caption: { background: { colors: ["#52658F", "#9A8FBF", "#F2B6B8"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "lại tự mình đa tình", text_color: "#373653", type: "static_content" } },
                    { overlay_id: "caption:khong_du_tot", source: "remote", caption: { background: { colors: ["#AFC6D8", "#C8D5E2", "#E0D1DE"] }, icon: { type: "sf_symbol", data: "cloud.sun.rain.fill", color: "#455467" }, max_lines: 1, text: "chắc tại mình không đủ tốt", text_color: "#455467", type: "static_content" } },
                    { overlay_id: "caption:hy_vong_that_vong", source: "remote", caption: { background: { colors: ["#8E354A", "#C45D69", "#F0B6A8"] }, icon: { data: "🥀", type: "emoji" }, max_lines: 1, text: "một chút hy vọng, một đống thất vọng", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:het_duyen_het_thuong", source: "remote", caption: { background: { colors: ["#334E68", "#627D98", "#BCCCDC"] }, icon: { data: "💭", type: "emoji" }, max_lines: 1, text: "hết duyên hay hết thương?", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:nguoi_vui_nho", source: "remote", caption: { background: { colors: ["#455A64", "#78909C", "#CFD8DC"] }, icon: { data: "🩶", type: "emoji" }, max_lines: 1, text: "người vui có nhớ người buồn không", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:da_xem_chua_rep", source: "remote", caption: { background: { colors: ["#2979FF", "#64B5F6", "#BBDEFB"] }, icon: { data: "📱", type: "emoji" }, max_lines: 1, text: "đã xem, chưa rep, đã đau", text_color: "#15345C", type: "static_content" } },
                    { overlay_id: "caption:dung_im_lang", source: "remote", caption: { background: { colors: ["#FF8FA3", "#FFB3C6", "#FFE0E9"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "đừng im lặng với em mà", text_color: "#812D49", type: "static_content" } },
                    { overlay_id: "caption:nho_thi_nho", source: "remote", caption: { background: { colors: ["#E5A642", "#F4CB78", "#FFF0C2"] }, icon: { data: "🙂", type: "emoji" }, max_lines: 1, text: "nhớ thì nhớ, quay lại thì thôi", text_color: "#633F13", type: "static_content" } },
                    { overlay_id: "caption:em_hong_doi", source: "remote", caption: { background: { colors: ["#65A30D", "#A3C957", "#E2F0B0"] }, icon: { data: "🥲", type: "emoji" }, max_lines: 1, text: "em hong có dỗi, em chỉ buồn", text_color: "#2F4712", type: "static_content" } },
                    { overlay_id: "caption:doi_roi", source: "remote", caption: { background: { colors: ["#FF5F6D", "#FFC371"] }, icon: { data: "😤", type: "emoji" }, max_lines: 1, text: "Dỗi rồi", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:dung_choc_be", source: "remote", caption: { background: { colors: ["#F1BDD0", "#F8DCE5", "#E8D1F2"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "thui mừ đừng có chọc bé", text_color: "#70475D", type: "static_content" } },
                    { overlay_id: "caption:dung_lam_be_quao", source: "remote", caption: { background: { colors: ["#FF8A5B", "#FFB36B", "#FFE3A3"] }, icon: { data: "😾", type: "emoji" }, max_lines: 1, text: "đừng có làm bé quạo", text_color: "#71351F", type: "static_content" } },
                    { overlay_id: "caption:xin_lui_duoc_chua", source: "remote", caption: { background: { colors: ["#F6D365", "#FDA085"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "Xin lũi được chưa", text_color: "#000000", type: "static_content" } },
                    { overlay_id: "caption:biet_roi_kho", source: "remote", caption: { background: { colors: ["#FF7A59", "#FFAD73", "#FFE0A3"] }, icon: { data: "🥲", type: "emoji" }, max_lines: 1, text: "bíc gòi khổ lém", text_color: "#71351F", type: "static_content" } },
                    { overlay_id: "caption:hong_be_oi", source: "remote", caption: { background: { colors: ["#58C9A5", "#A4E6C8", "#E0F7D9"] }, icon: { data: "🥹", type: "emoji" }, max_lines: 1, text: "hong bé ơi", text_color: "#205844", type: "static_content" } },
                    { overlay_id: "caption:khum_biet_nua", source: "remote", caption: { background: { colors: ["#5367C5", "#8F9FE8", "#D5D8FF"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "khum có bíc nữa", text_color: "#29346F", type: "static_content" } },
                    { overlay_id: "caption:cai_deo_ma", source: "remote", caption: { background: { colors: ["#FF6B6B", "#FF8E53", "#FFD166"] }, icon: { data: "🤬", type: "emoji" }, max_lines: 1, text: "cái đéo má ??", text_color: "#542323", type: "static_content" } },
                    { overlay_id: "caption:cai_gi_vay_troi", source: "remote", caption: { background: { colors: ["#FF512F", "#FF8C42", "#FFD166"] }, icon: { data: "❗", type: "emoji" }, max_lines: 1, text: "Cái gì vậy trời", text_color: "#672016", type: "static_content" } },
                    { overlay_id: "caption:khong_the_tin_noi", source: "remote", caption: { background: { colors: ["#3867FF", "#725CFF", "#B9A5FF"] }, icon: { data: "❓", type: "emoji" }, max_lines: 1, text: "Không thể tin nổi", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:vl_m_oi", source: "remote", caption: { background: { colors: ["#20212D", "#51566D", "#A8B4C9"] }, icon: { data: "😳", type: "emoji" }, max_lines: 1, text: "vl m ơi?", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:ua_alo", source: "remote", caption: { background: { colors: ["#FFB347", "#FFD166", "#FFF0A8"] }, icon: { data: "questionmark", type: "sf_symbol", color: "#654018" }, max_lines: 1, text: "Ủa alo", text_color: "#654018", type: "static_content" } },
                    { overlay_id: "caption:alo_gi_da", source: "remote", caption: { background: { colors: ["#00A896", "#55CDB5", "#B8F0D8"] }, icon: { data: "😭", type: "emoji" }, max_lines: 1, text: "Ủa alo, gì dạ?", text_color: "#104B45", type: "static_content" } },
                    { overlay_id: "caption:ho", source: "remote", caption: { background: { colors: ["#E63946", "#F07167", "#FFB4A2"] }, icon: { data: "🤨", type: "emoji" }, max_lines: 1, text: "hỏ?", text_color: "#681D2A", type: "static_content" } },
                    { overlay_id: "caption:lai_phai_lo", source: "remote", caption: { background: { colors: ["#70C1B3", "#B7E4A8", "#F9F7A8"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "lại phải lọ", text_color: "#294B42", type: "static_content" } },
                    { overlay_id: "caption:noi_chuyen_met", source: "remote", caption: { background: { colors: ["#6D597A", "#9A789D", "#D5B8D2"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "nói chuyện nghe mắc mệt", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:het_noi_noi", source: "remote", caption: { background: { colors: ["#52734D", "#86A873", "#D5E6A8"] }, icon: { data: "🙄", type: "emoji" }, max_lines: 1, text: "đúng là hết nói nổi", text_color: "#263D27", type: "static_content" } },
                    { overlay_id: "caption:chan_bo_may_di", source: "remote", caption: { background: { colors: ["#6A0572", "#AB1745", "#FF7B54"] }, icon: { data: "🙄", type: "emoji" }, max_lines: 1, text: "Chan bố mày đi", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:tuyet_doi_khong_nghe", source: "remote", caption: { background: { colors: ["#FF416C", "#FF4B2B"] }, icon: { data: "🙉", type: "emoji" }, max_lines: 1, text: "Tuyệt đối không nghe", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:khong_thay_khong_nghe", source: "remote", caption: { background: { colors: ["#C4D9CB", "#E5E6D0", "#F3D9C5"] }, icon: { data: "🙈", type: "emoji" }, max_lines: 1, text: "không biết, không thấy, không nghe", text_color: "#425348", type: "static_content" } },
                    { overlay_id: "caption:noi_it_lo", source: "remote", caption: { background: { colors: ["#145A64", "#398A8C", "#B8E0D2"] }, icon: { data: "🤫", type: "emoji" }, max_lines: 1, text: "nói ít thôi, lộ hết bây giờ", text_color: "#12383D", type: "static_content" } },
                    { overlay_id: "caption:nguoi_im_lang_gap_nguoi_hay_noi", source: "remote", caption: { background: { colors: ["#232526", "#414345", "#6C7A89", "#B0BEC5"] }, icon: { data: "🤐", type: "emoji" }, max_lines: 1, text: "Người im lặng gặp người hay nói", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:noi_het_bi_mat_thi_co_yeu_hong", source: "remote", caption: { background: { colors: ["#D8B4E2", "#EAC7D8", "#C4D7F2"] }, icon: { data: "🤫", type: "emoji" }, max_lines: 1, text: "Nói hết bí mật thì có yêu hong", text_color: "#55415F", type: "static_content" } },
                    { overlay_id: "caption:eh_nha_ma", source: "remote", caption: { background: { colors: ["#F6C5B9", "#F2BFC8", "#E9C6DB"] }, icon: { data: "exclamationmark.bubble.fill", type: "sf_symbol", color: "#C47C89" }, max_lines: 1, text: "ê nha má", text_color: "#70454D", type: "static_content" } },
                    { overlay_id: "caption:e_question", source: "remote", caption: { background: { colors: ["#C8DDEB", "#D4E3EB", "#E2DCE9"] }, icon: { data: "questionmark.circle.fill", type: "sf_symbol", color: "#789CB5" }, max_lines: 1, text: "ê ????", text_color: "#4B5E70", type: "static_content" } },
                    { overlay_id: "caption:chiu_luon_a", source: "remote", caption: { background: { colors: ["#D3D0E8", "#DCD2E9", "#E8D9E6"] }, icon: { data: "🤷", type: "emoji" }, max_lines: 1, text: "chịu luôn á", text_color: "#5B5472", type: "static_content" } },
                    { overlay_id: "caption:dien_dau", source: "remote", caption: { background: { colors: ["#D2C8E8", "#DEC9E4", "#EBCBD8"] }, icon: { data: "brain.head.profile", type: "sf_symbol", color: "#A07DAD" }, max_lines: 1, text: "điên đầu quá đi mất", text_color: "#624C6B", type: "static_content" } },
                    { overlay_id: "caption:mac_met", source: "remote", caption: { background: { colors: ["#D8C8E8", "#E2CBE6", "#EBCFDF"] }, icon: { data: "battery.0percent", type: "sf_symbol", color: "#A183B3" }, max_lines: 1, text: "mắc mệt quá m ơi", text_color: "#604D6C", type: "static_content" } },
                    { overlay_id: "caption:y_la_met", source: "remote", caption: { background: { colors: ["#C7DCE8", "#D2E2E8", "#E0E5E3"] }, icon: { data: "cloud.fill", type: "sf_symbol", color: "#7D9EAB" }, max_lines: 1, text: "ý là mệt á 🥲", text_color: "#4B626B", type: "static_content" } },
                    { overlay_id: "caption:lai_mot_minh", source: "remote", caption: { background: { colors: ["#C9CEE3", "#D5D0E8", "#E2D7E8"] }, icon: { data: "🥲", type: "emoji" }, max_lines: 1, text: "lại một mình nầy", text_color: "#51546E", type: "static_content" } },
                    { overlay_id: "caption:alone", source: "remote", caption: { background: { colors: ["#C9CDE2", "#D5CDE5", "#E3D2E4"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "alone 😭", text_color: "#505571", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Deadline, Học hành & Tiền 💸",
                items: [
                    { overlay_id: "caption:deadline_ruot", source: "remote", caption: { background: { colors: ["#ED213A", "#93291E"] }, icon: { data: "🔥", type: "emoji" }, max_lines: 1, text: "Deadline dí tụt quần", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:doi_tru_deadline", source: "remote", caption: { background: { colors: ["#F0D1A4", "#F5E2BD", "#D5D9EF"] }, icon: { data: "📚", type: "emoji" }, max_lines: 1, text: "đời cho gì nhận nấy, trừ deadline", text_color: "#5B4A35", type: "static_content" } },
                    { overlay_id: "caption:di_lam_vi_dam_me", source: "remote", caption: { background: { colors: ["#FDC830", "#F37335"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "Đi làm vì đam mê", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:ca_o_ran_doc", source: "remote", caption: { background: { colors: ["#0F2027", "#1B5E20", "#66BB6A"] }, icon: { data: "🐍", type: "emoji" }, max_lines: 1, text: "Cả ổ rắn độc", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:nghien_cuu_khoa_hoc", source: "remote", caption: { background: { colors: ["#0F2027", "#2C5364"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Cần nạp cafein gấp", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:tien_dau_ma_tieu", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "💸", type: "emoji" }, max_lines: 1, text: "Tiền đâu mà tiêu", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:luc_nao_co_tien_thi_moi_di_a", source: "remote", caption: { background: { colors: ["#0F2027", "#203A43", "#2C5364"] }, icon: { data: "💸", type: "emoji" }, max_lines: 1, text: "Lúc nào có tiền thì mới đi á", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:doc_so_tai_khoan", source: "remote", caption: { background: { colors: ["#1E90FF", "#00D4FF"] }, icon: { data: "💳", type: "emoji" }, max_lines: 1, text: "đọc số tài khoản", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:co_tien_lam_phien_thien_ha", source: "remote", caption: { background: { colors: ["#BFA06A", "#E8D5AD", "#F6EBDD"] }, icon: { data: "💰", type: "emoji" }, max_lines: 1, text: "Có tiền làm phiền thiên hạ", text_color: "#493824", type: "static_content" } },
                    { overlay_id: "caption:co_tien_noi_tiep", source: "remote", caption: { background: { colors: ["#075E54", "#16A085", "#B7E4C7"] }, icon: { data: "💸", type: "emoji" }, max_lines: 1, text: "có tiền thì nói chuyện tiếp", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:doc_lap_tai_chinh", source: "remote", caption: { background: { colors: ["#B8C8B3", "#D9DFC5", "#EAD9B7"] }, icon: { data: "💰", type: "emoji" }, max_lines: 1, text: "độc lập tài chính, độc thân tình cảm", text_color: "#405340", type: "static_content" } },
                    { overlay_id: "caption:cu_tu_tu_khoai_se_nhu", source: "remote", caption: { background: { colors: ["#56AB2F", "#A8E063"] }, icon: { data: "🥔", type: "emoji" }, max_lines: 1, text: "Cứ từ từ khoai sẽ nhừ", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:kiem_tra_nhan_pham", source: "remote", caption: { background: { colors: ["#654EA3", "#EAAFC8"] }, icon: { data: "🎲", type: "emoji" }, max_lines: 1, text: "Kiểm tra nhân phẩm", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:gac_buon_ngu", source: "remote", caption: { background: { colors: ["#C9D5EE", "#D8D5F0", "#E9D9EF"] }, icon: { data: "moon.zzz.fill", type: "sf_symbol", color: "#7888BD" }, max_lines: 1, text: "gấc buồn ngủ", text_color: "#424B70", type: "static_content" } },
                    { overlay_id: "caption:luoi_hoc_quaa", source: "remote", caption: { background: { colors: ["#D4C6F0", "#E2CBEF", "#F0D5E8"] }, icon: { data: "📚", type: "emoji" }, max_lines: 1, text: "lười học quáa", text_color: "#59476F", type: "static_content" } },
                    { overlay_id: "caption:deadline_di", source: "remote", caption: { background: { colors: ["#F1C6B8", "#EDCDB4", "#E7D8B8"] }, icon: { data: "figure.run", type: "sf_symbol", color: "#C18A6E" }, max_lines: 1, text: "+1 máy bị deadline dí 🏃🏾♂️💨", text_color: "#694F40", type: "static_content" } },
                    { overlay_id: "caption:chay_vi", source: "remote", caption: { background: { colors: ["#F2C4B6", "#EFC8B1", "#E9D2B8"] }, icon: { data: "💸", type: "emoji" }, max_lines: 1, text: "cháy ví", text_color: "#6B4B3E", type: "static_content" } },
                    { overlay_id: "caption:het_tien_vi_cai_nay", source: "remote", caption: { background: { colors: ["#F4C6B4", "#EFC2B5", "#E6C8C9"] }, icon: { data: "wallet.bifold.fill", type: "sf_symbol", color: "#C17F72" }, max_lines: 1, text: "hết tiền vì cái này =))", text_color: "#704C47", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Daily & Đời thường ☕",
                items: [
                    { overlay_id: "caption:ngay_moi_vui_ve", source: "remote", caption: { background: { colors: ["#FFB703", "#FFD166", "#FFF0A8"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Ngày mới vui vẻ", text_color: "#69420A", type: "static_content" } },
                    { overlay_id: "caption:coffee_time", source: "remote", caption: { background: { colors: ["#4E342E", "#8D6E63"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Coffee Time!", localized_text: { en: "Coffee Time!", vn: "Giờ uống cà phê!" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:matcha_latte", source: "remote", caption: { background: { colors: ["#C8E6C9", "#A5D6A7", "#81C784"] }, icon: { data: "🍃", type: "emoji" }, max_lines: 1, text: "Matcha Latte 🍵", text_color: "#1B5E20E6", type: "static_content" } },
                    { overlay_id: "caption:mixue_time", source: "remote", caption: { background: { colors: ["#FFF9C4", "#F8BBD0"] }, icon: { data: "🍦", type: "emoji" }, max_lines: 1, text: "Mixue Time!", localized_text: { en: "Mixue Time!", vn: "Giờ Mixue!" }, text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:tien_mua_tra_sua", source: "remote", caption: { background: { colors: ["#D7B77D", "#EAD6AA", "#F5E7CC"] }, icon: { data: "🧋", type: "emoji" }, max_lines: 1, text: "tiền không mua được tất cả, nhưng mua được trà sữa", text_color: "#5D472B", type: "static_content" } },
                    { overlay_id: "caption:an_com_chua", source: "remote", caption: { background: { colors: ["#FF9800", "#F57C00"] }, icon: { data: "🍽️", type: "emoji" }, max_lines: 1, text: "Ăn cơm chưa?", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:dinner_time", source: "remote", caption: { background: { colors: ["#FFCCBC", "#FF8A80"] }, icon: { data: "🍽️", type: "emoji" }, max_lines: 1, text: "Dinner Time!", localized_text: { en: "Dinner Time!", vn: "Giờ ăn tối!" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:di_choi_khong", source: "remote", caption: { background: { colors: ["#E91E63", "#C2185B"] }, icon: { data: "✈️", type: "emoji" }, max_lines: 1, text: "Đi chơi không?", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:tuyet_voi_uong_nao", source: "remote", caption: { background: { colors: ["#F0C58E", "#F5D9A9", "#EBC6B8"] }, icon: { data: "🥂", type: "emoji" }, max_lines: 1, text: "tuyệt vời, uống nào!", text_color: "#65462D", type: "static_content" } },
                    { overlay_id: "caption:shopping_time", source: "remote", caption: { background: { colors: ["#B3E5FC", "#FFFFFF"] }, icon: { data: "🛍️", type: "emoji" }, max_lines: 1, text: "Shopping Time!", localized_text: { en: "Shopping Time!", vn: "Giờ mua sắm!" }, text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:cinema_time", source: "remote", caption: { background: { colors: ["#1A237E", "#455A64"] }, icon: { data: "🎬", type: "emoji" }, max_lines: 1, text: "Cinema Time!", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:tuyet_doi_dien_anh", source: "remote", caption: { background: { colors: ["#455A64", "#263238"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Tuyệt đối điện ảnh", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:qua_la_dien_anh", source: "remote", caption: { background: { colors: ["#26A69A", "#00897B"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Quá là điện ảnh", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:locket_time", source: "remote", caption: { background: { colors: ["#ECEFF1", "#B3E5FC"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Locket Time!", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:chilling_time", source: "remote", caption: { background: { colors: ["#E1BEE7", "#F8BBD0"] }, icon: { data: "🌴", type: "emoji" }, max_lines: 1, text: "Chilling Time!", localized_text: { en: "Chilling Time!", vn: "Giờ thư giãn!" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:graduation_day", source: "remote", caption: { background: { colors: ["#1A237E", "#283593"] }, icon: { data: "🎓", type: "emoji" }, max_lines: 1, text: "Happy Graduation Day!", localized_text: { en: "Happy Graduation Day!", vn: "Chúc mừng tốt nghiệp!" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:bien_oiiii", source: "remote", caption: { background: { colors: ["#56CFE1", "#72EFDD", "#B8F3FF"] }, icon: { data: "🌊", type: "emoji" }, max_lines: 1, text: "Biển ơiiii", text_color: "#124559", type: "static_content" } },
                    { overlay_id: "caption:hoi_chieu_troi_mua", source: "remote", caption: { background: { image: { type: "image", data: "cloud_cover", source: "local" }, colors: ["#546E7A", "#263238"] }, icon: { data: "🌧️", type: "emoji" }, max_lines: 1, text: "Hồi chiều trời mưa...", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:rainy_day", source: "remote", caption: { background: { image: { type: "image", data: "cloud_cover", source: "local" }, colors: ["#6D4C41", "#8D6E63", "#BCAAA4"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Rainy Day ☕🌧️", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:cam_lanh", source: "remote", caption: { background: { colors: ["#2193B0", "#6DD5ED"] }, icon: { data: "🤧", type: "emoji" }, max_lines: 1, text: "Cảm lạnh", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:bau_troi_da_ly_huong", source: "remote", caption: { background: { colors: ["#B8A1D9", "#D8C6E8", "#A9B8E8"] }, icon: { type: "sf_symbol", data: "cloud.moon.fill", color: "#FFFFFF" }, max_lines: 1, text: "nhìn bầu trời màu dạ lý hương", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:night_vibes", source: "remote", caption: { background: { colors: ["#B993D6", "#8CA6DB", "#C9B1FF"] }, icon: { data: "🪐", type: "emoji" }, max_lines: 1, text: "Night Vibes 🌌", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:2am_thoughts", source: "remote", daily_start_hour: 1, daily_end_hour: 3, caption: { background: { colors: ["#0F2027", "#203A43", "#2C5364"] }, icon: { type: "sf_symbol", data: "cloud.bolt.fill", color: "#FFFFFFE6" }, max_lines: 1, text: "2:00 AM Thoughts 🌙", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:ngu_ngon", source: "remote", caption: { background: { colors: ["#3F51B5", "#1A237E"] }, icon: { type: "sf_symbol", data: "moon.zzz.fill", color: "#FFFFFFE6" }, max_lines: 1, text: "Ngủ ngon", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:sweet_dream", source: "remote", caption: { background: { colors: ["#A1C4FD", "#C2E9FB", "#E0F7FA"] }, icon: { data: "☁️", type: "emoji" }, max_lines: 1, text: "Sweet Dream 🧊", text_color: "#1A237EE6", type: "static_content" } },
                    { overlay_id: "caption:nhiem_vu_di_ngu", source: "remote", caption: { background: { colors: ["#172554", "#334EAC", "#91A7FF"] }, icon: { data: "🫡", type: "emoji" }, max_lines: 1, text: "nhiệm vụ hệ thống: đi ngủ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:da_den_luc_tat_nguon", source: "remote", caption: { background: { colors: ["#283593", "#5C6BC0", "#B3C5FF"] }, icon: { data: "😴", type: "emoji" }, max_lines: 1, text: "đã đến lúc tắt nguồn", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:nao_nghi_lam_tay_van_online", source: "remote", caption: { background: { colors: ["#FF6B35", "#FF9F1C", "#FFE0A3"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "não nghỉ làm, tay vẫn online", text_color: "#672812", type: "static_content" } },
                    { overlay_id: "caption:buon_ngu_chua_chiu_ngu", source: "remote", caption: { background: { colors: ["#7B2CBF", "#B185DB", "#E0C3FC"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "buồn ngủ nhưng chưa chịu ngủ", text_color: "#39204F", type: "static_content" } },
                    { overlay_id: "caption:pin_nguoi_dung_con_1", source: "remote", caption: { background: { colors: ["#D62828", "#F77F00", "#FCBF49"] }, icon: { data: "🚨", type: "emoji" }, max_lines: 1, text: "cảnh báo: pin người dùng còn 1%", text_color: "#651515", type: "static_content" } },
                    { overlay_id: "caption:nhiem_vu_hom_nay_nam_im", source: "remote", caption: { background: { colors: ["#168AAD", "#52B69A", "#D9ED92"] }, icon: { data: "🛌", type: "emoji" }, max_lines: 1, text: "nhiệm vụ hôm nay: nằm im", text_color: "#17483F", type: "static_content" } },
                    { overlay_id: "caption:mai_tinh_nay_ngu", source: "remote", caption: { background: { colors: ["#343A40", "#6C757D", "#ADB5BD"] }, icon: { data: "💀", type: "emoji" }, max_lines: 1, text: "mai tính, nay ngủ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:offline_de_hoi_sinh", source: "remote", caption: { background: { colors: ["#006D77", "#83C5BE", "#EDF6F9"] }, icon: { data: "💤", type: "emoji" }, max_lines: 1, text: "offline để hồi sinh", text_color: "#164E52", type: "static_content" } },
                    { overlay_id: "caption:xin_moii", source: "remote", caption: { background: { colors: ["#F6B6C8", "#EBC6E8", "#D8C8F4"] }, icon: { data: "👋", type: "emoji" }, max_lines: 1, text: "xin mờii", text_color: "#633F59", type: "static_content" } },
                    { overlay_id: "caption:helo_ca_nha_iu", source: "remote", caption: { background: { colors: ["#F4C3D5", "#EBC6E8", "#D8D1F2"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "hé lô cả nhà iu", text_color: "#694A68", type: "static_content" } },
                    { overlay_id: "caption:ca_nha_thay_em_cute", source: "remote", caption: { background: { colors: ["#F4C5D9", "#F5D2C8", "#F7DFCA"] }, icon: { data: "face.smiling.fill", type: "sf_symbol", color: "#C77F9B" }, max_lines: 1, text: "cả nhà thấy em cute hong ạ", text_color: "#704B59", type: "static_content" } },
                    { overlay_id: "caption:com_nuoc_chua", source: "remote", caption: { background: { colors: ["#F5C9B8", "#F4D5B6", "#F4E1C5"] }, icon: { data: "🍚", type: "emoji" }, max_lines: 1, text: "cơm nước gì chưa người đẹp", text_color: "#6D5140", type: "static_content" } },
                    { overlay_id: "caption:an_nho", source: "remote", caption: { background: { colors: ["#F8D5A8", "#F6C6A8", "#F3B9A9"] }, icon: { data: "🍜", type: "emoji" }, max_lines: 1, text: "ăn nhó", text_color: "#704A36", type: "static_content" } },
                    { overlay_id: "caption:chup_moi_cho_an", source: "remote", caption: { background: { colors: ["#F5C5A9", "#F5D5B6", "#F8E2BE"] }, icon: { data: "camera.fill", type: "sf_symbol", color: "#C27F5E" }, max_lines: 1, text: "chụp mới cho ăn", text_color: "#684B3D", type: "static_content" } },
                    { overlay_id: "caption:nham_nham", source: "remote", caption: { background: { colors: ["#F8D7A7", "#F5CBA1", "#F2BDA5"] }, icon: { data: "birthday.cake.fill", type: "sf_symbol", color: "#D18D59" }, max_lines: 1, text: "nhăm nhăm", text_color: "#704D35", type: "static_content" } },
                    { overlay_id: "caption:lanh_thay_me", source: "remote", caption: { background: { colors: ["#BEDCEB", "#C9E5EE", "#D9E9EF"] }, effect: "snow", icon: { data: "snowflake", type: "sf_symbol", color: "#6D9DB8" }, max_lines: 1, text: "lạnh thấy mẹ 🥶", text_color: "#405D70", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Chứng nhận của Locket",
                items: [
                    { overlay_id: "caption:locket_cuti", source: "remote", caption: { background: { colors: ["#35B5E8", "#19A1D8"] }, icon: { data: "checkmark.seal.fill", type: "sf_symbol" }, max_lines: 1, text: "Locket xác nhận bạn cutii", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:locket_xinh", source: "remote", caption: { background: { colors: ["#FFD45C", "#F5B91E"] }, icon: { data: "checkmark.seal.fill", type: "sf_symbol" }, max_lines: 1, text: "Locket xác nhận bạn xjnh gái", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:locket_dep", source: "remote", caption: { background: { colors: ["#258DEB", "#1672D4"] }, icon: { data: "checkmark.seal.fill", type: "sf_symbol" }, max_lines: 1, text: "Locket xác nhận bạn đẹp chai", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:locket_dangiu", source: "remote", caption: { background: { colors: ["#FF638B", "#F44772"] }, icon: { data: "checkmark.seal.fill", type: "sf_symbol" }, max_lines: 1, text: "Locket xác nhận bạn dangiu", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:gai_dep", source: "remote", caption: { background: { colors: ["#FF91AE", "#F8759B"] }, icon: { data: "checkmark.seal.fill", type: "sf_symbol" }, max_lines: 1, text: "Đã xác minh bạn là gái đẹp", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:trai_dep", source: "remote", caption: { background: { colors: ["#4A9FEF", "#267DD7"] }, icon: { data: "checkmark.seal.fill", type: "sf_symbol" }, max_lines: 1, text: "Đã xác minh bạn là trai đẹp", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:be_ngoan", source: "remote", caption: { background: { colors: ["#E9B9C5", "#D9A4B3"] }, icon: { data: "checkmark.seal.fill", type: "sf_symbol" }, max_lines: 1, text: "Đã xác nhận bạn là bé ngoan", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:tuyen_duong", source: "remote", caption: { background: { colors: ["#D94A77", "#B82D59"] }, icon: { data: "checkmark.seal.fill", type: "sf_symbol" }, max_lines: 1, text: "Locket tuyên dương bạn cute", text_color: "#FFFFFF", type: "static_content" } }
                ]
            }
        ])
    });
    // ============================================================
    // 9. TÍNH NĂNG NÂNG CAO (GỘP TỪ BẢN DN — BỎ CAPTION / FILTER UI / PHOTOBOOTH)
    //    Bản quyền: Văn Trường
    //    Nguyên tắc: mỗi cờ khai báo đúng một lần, không phần nào ghi đè phần nào
    // ============================================================

    // ============================================================
    // 9.1 · MẮT 1 — GOLD: MỞ KHOÁ TOÀN PHẦN
    //   Thân bài (entitlements RevenueCat) do VanTruong_Core.js bơm vào,
    //   ở đây chốt toàn bộ cờ mà app đọc để không còn paywall nào chặn.
    // ============================================================
    Object.assign(obj.entries, {
        // trạng thái tài khoản
        gold_active: "true",
        gold_user: "true",
        is_gold_user: "true",
        user_is_gold: "true",
        has_gold: "true",
        gold_enabled: "true",
        is_gold: "true",
        is_premium: "true",
        premium_active: "true",
        is_vip: "true",
        subscription_active: "true",
        subscription_status: "active",
        subscriber_status: "active",
        gold_subscription_active: "true",
        gold_badge_enabled: "true",
        gold_badge_visible: "true",
        show_gold_badge: "true",

        // tắt sạch paywall / upsell
        paywall_enabled: "false",
        show_paywall: "false",
        should_show_paywall: "false",
        paywall_required: "false",
        force_paywall: "false",
        upsell_enabled: "false",
        show_upsell: "false",
        gold_upsell_enabled: "false",
        revenuecat_enabled: "false",
        require_subscription: "false",
        subscription_required: "false",
        restore_purchases_required: "false",

        // quyền lợi gold
        gold_views_enabled: "true",
        gold_views_free: "true",
        gold_streaks_free: "true",
        streak_recovery_enabled: "true",
        streak_recovery_free: "true",
        longer_videos_free: "true",
        remove_ads: "true",
        ads_enabled: "false",

        // MẮT 1 — đầu mối gold nằm ở đâu (để soi nhanh khi lỗi)
        vt_gold_enabled: VT_GOLD_ENABLED ? "true" : "false",
        vt_gold_unlock_script: "VanTruong_Core.js",
        vt_gold_source: "revenuecat"
    });

    // ============================================================
    // 9.1b · MẮT 2 — CLOUDFLARE WORKER (gắn thẳng vào config)
    //   App gọi AI filter / lấy khung / auto 🔥 đều trỏ về Worker của anh.
    //   Core.js bắt request gốc rồi đổi Host sang Worker — khai báo dưới đây
    //   là bản đồ để soi & đổi domain 1 chỗ khi anh đổi Worker.
    // ============================================================
    Object.assign(obj.entries, {
        vt_worker_host: VT_WORKER_HOST,
        vt_worker_base_url: VT_WORKER_BASE,
        vt_api_map: JSON.stringify(VT_API),

        ai_filter_endpoint: VT_API.generateFilteredImage,
        ai_filter_base_url: VT_WORKER_BASE,
        filter_api_base_url: VT_WORKER_BASE,
        filters_endpoint: VT_API.getFilters,
        generate_filtered_image_url: VT_API.generateFilteredImage,
        get_filters_url: VT_API.getFilters,
        frames_endpoint: VT_API.frames,
        ai_kontext_endpoint: VT_API.aiKontext,
        ai_proxy_enabled: "true",
        ai_use_custom_endpoint: "true",
        auto_react_config_url: VT_API.autoConfig,
        auto_react_enabled: "true",
        auto_react_interval_minutes: "5",
        auto_react_emoji: "🔥"
    });

    // --- 9.2 CAMERA THEME / MÀU CAMERA / ICON APP / WIDGET FRAME ---
    Object.assign(obj.entries, {
        camera_themes_enabled: "true",
        camera_theme_enabled: "true",
        camera_theme_sheet_enabled: "true",
        camera_theme_picker_enabled: "true",
        camera_color_enabled: "true",
        camera_colors_enabled: "true",
        camera_themes: JSON.stringify(["sakura", "snowflake", "sunset", "surfboard", "ootd"]),
        camera_themes_config: JSON.stringify({ enabled: true, themes: ["sakura", "snowflake", "sunset", "surfboard", "ootd"] }),
        camera_theme_config: JSON.stringify({ enabled: true, themes: ["sakura", "snowflake", "sunset", "surfboard", "ootd"] }),
        camera_styles_enabled: "true",
        cameraStylesEnabled: "true",
        camera_styles_premium: "false",
        camera_style_gold_badge: "false",
        app_icon_picker_enabled: "true",
        app_icons_enabled: "true",
        year_of_the_horse_icon_enabled: "true",
        custom_widget_frames_enabled: "true",
        widget_frames_enabled: "true",
        widget_frame_enabled: "true",
        widget_frames: "true"
    });

    // --- 9.3 AI MOMENTS: xem & mở mờ, không paywall --------------
    Object.assign(obj.entries, {
        ai_moments_enabled: "true",
        ai_moments_viewing_enabled: "true",
        ai_moments_free_viewing: "true",
        ai_viewing_requires_gold: "false",
        lock_ai_moments_behind_gold: "false",
        show_ai_gold_upsell: "false",
        show_gold_upsell_on_view: "false",
        ai_paywall_enabled: "false",
        unblur_ai_moments: "true",
        unblur_gold_moments: "true",
        unlock_all_ai_styles: "true",
        locket_ai_generation_enabled: "true",
        ai_generation_daily_limit: "99999",
        ai_free_generations_per_day: "99999",
        gold_moments_enabled: "true",
        gold_moments_free_viewing: "true",
        exclusive_moments_free: "true"
    });

    // ============================================================
    // 10. PHOTOBOOTH — 133 KHUNG ẢNH (bộ khung của Văn Trường)
    //     1 ô: 25 · 2 ô: 17 · 3 ô: 18 · 4 ô: 73
    //     App đọc qua camera_filter_config / photobooth_* (kiểu overlay cutout)
    //     Mỗi khung: uid riêng (vt_pbX_YY) + link ảnh gốc + số ô
    // ============================================================
    var VT_PB_THEME = {
        1: { grid: "1x1", colors: ["#FDA4AF", "#FB7185"], tint: "#FFE4E6", label: "Photobooth 1 ô" },
        2: { grid: "2x1", colors: ["#A78BFA", "#8B5CF6"], tint: "#EDE9FE", label: "Photobooth 2 ô" },
        3: { grid: "3x1", colors: ["#60A5FA", "#3B82F6"], tint: "#DBEAFE", label: "Photobooth 3 ô" },
        4: { grid: "2x2", colors: ["#FBBF24", "#F59E0B"], tint: "#FEF3C7", label: "Photobooth 4 ô" }
    };

    var VT_PB_FRAMES = [
        { uid: "vt_pb1_01", name: "🎵 Trình Phát Nhạc Kính Mờ Viền Trắng (1 ô)", url: "https://i.ibb.co/Kj9K9KB7/IMG-1859.jpg", slots: 1 },
        { uid: "vt_pb1_02", name: "🎂 Sinh Nhật Dịu Nhẹ Bánh Dâu (1 ô)", url: "https://i.ibb.co/pmDFvH8/IMG-1866.jpg", slots: 1 },
        { uid: "vt_pb1_03", name: "🎄 Giáng Sinh An Lành Kem Đỏ Đô (1 ô)", url: "https://i.ibb.co/Sw2CY7D4/IMG-1922.jpg", slots: 1 },
        { uid: "vt_pb1_04", name: "❄️ Chào Mùa Đông Băng Giá (1 ô)", url: "https://i.ibb.co/JRkLpB8f/IMG-1929.jpg", slots: 1 },
        { uid: "vt_pb1_05", name: "📸 Locket Camera", url: "https://i.ibb.co/qM92BZJN/pb-khung1-locket-camera.png", slots: 1 },
        { uid: "vt_pb1_06", name: "🎧 Trình Phát Nhạc PC", url: "https://i.ibb.co/JR6bpNTx/pb-khung1-spotify-PC.png", slots: 1 },
        { uid: "vt_pb1_07", name: "🩷 Trình Phát Nhạc Hồng", url: "https://i.ibb.co/Bd85vXd/pb-khung1-spotify-hong.png", slots: 1 },
        { uid: "vt_pb1_08", name: "🎀 Chụp Ghép Dễ Thương", url: "https://i.ibb.co/rftzQtJ8/pb-khung1-photobooth-cute.png", slots: 1 },
        { uid: "vt_pb1_09", name: "🎞️ Chụp Ghép Cổ Điển", url: "https://i.ibb.co/chvrZsq6/pb-khung1-frame-classic-pb.png", slots: 1 },
        { uid: "vt_pb1_10", name: "🐱 Hello Kitty Ngọt Ngào", url: "https://i.ibb.co/21DKfDpd/pb-khung1-hello-kitty-pastel-ngot-ngao.png", slots: 1 },
        { uid: "vt_pb1_11", name: "🎀 Khung Hello Kitty Hồng", url: "https://i.ibb.co/212LnDY4/pb-khung1-hello-kitty-hong-pastel.png", slots: 1 },
        { uid: "vt_pb1_12", name: "🎀 Nơ Dịu Nhẹ Viền Ren", url: "https://i.ibb.co/pvH98V12/pb-khung1-pastel-vien-ren.png", slots: 1 },
        { uid: "vt_pb1_13", name: "🌼 Hoa Xinh Dịu Nhẹ", url: "https://i.ibb.co/V0JVKzCz/pb-khung1-hoa-pastel-vien-xanh-xinh.png", slots: 1 },
        { uid: "vt_pb1_14", name: "🕷️ Nhện Đỏ", url: "https://i.ibb.co/DPDXpXDH/pb-khung1-spiderred.png", slots: 1 },
        { uid: "vt_pb1_15", name: "🌙 Không Gian Xanh", url: "https://i.ibb.co/PsM4mFBY/pb-khung1-khong-gian-xanh-pastel.png", slots: 1 },
        { uid: "vt_pb1_16", name: "⭐ Ngôi Sao Hồng", url: "https://i.ibb.co/JMjCMTq/pb-khung1-ngoi-sao-hong-pastel.png", slots: 1 },
        { uid: "vt_pb1_17", name: "🦭 Sò Hải Cẩu Dịu Nhẹ", url: "https://i.ibb.co/QFPpT42Q/pb-khung1-pastel-so-hai-cau.png", slots: 1 },
        { uid: "vt_pb1_18", name: "🖍️ Shin-Chan (1 ô)", url: "https://i.ibb.co/j9GqnqzG/pb-khung1-shin-chan.png", slots: 1 },
        { uid: "vt_pb1_19", name: "⭐ Hello Kitty & Sao", url: "https://i.ibb.co/KpBH441P/pb-khung1-anh-hellokitty-v-sao.png", slots: 1 },
        { uid: "vt_pb1_20", name: "⭐ Sao Vàng Xanh", url: "https://i.ibb.co/twnZnRCK/pb-khung1-xanh-tay-sao-vang.png", slots: 1 },
        { uid: "vt_pb1_21", name: "🎂 Sinh Nhật Hello Kitty", url: "https://i.ibb.co/Mx5cRQ41/pb-khung1-sinh-nhat-hello-kitty.png", slots: 1 },
        { uid: "vt_pb1_22", name: "💿 Khung Thập Niên 2000 Silver Holo", url: "https://i.ibb.co/wZbz4TGv/pb-khung1-y2k-silver-holo.png", slots: 1 },
        { uid: "vt_pb1_23", name: "👖 Khung Denim Cá Tính", url: "https://i.ibb.co/Hf2QXz3H/pb-khung1-denim-ripped.png", slots: 1 },
        { uid: "vt_pb1_24", name: "🎞️ Khung Cuộn Phim Hoài Cổ", url: "https://i.ibb.co/1f56bB2H/pb-khung1-film-nostalgia.png", slots: 1 },
        { uid: "vt_pb1_25", name: "✌️ Ông Tokuda (Chụp chung)", url: "https://i.ibb.co/hxp6ykws/IMG-2895.jpg", slots: 1 },
        { uid: "vt_pb2_01", name: "🎞️ Polaroid Cổ Điển (2 ô)", url: "https://i.ibb.co/LXNdDjTq/pb-khung2-Polaroid-vintage.png", slots: 2 },
        { uid: "vt_pb2_02", name: "🎄 Giáng Sinh Len Ấm (2 ô)", url: "https://i.ibb.co/233fXMdF/pb-khung2-merry-christmas.png", slots: 2 },
        { uid: "vt_pb2_03", name: "🖤 Soulmate (2 ô)", url: "https://i.ibb.co/svMSY8tv/pb-khung2-soulmate.png", slots: 2 },
        { uid: "vt_pb2_04", name: "💌 Tình Yêu Postcard (2 ô)", url: "https://i.ibb.co/mCjwcWzp/pb-khung2-love-postcard.png", slots: 2 },
        { uid: "vt_pb2_05", name: "📷 Camera Kỷ Niệm (2 ô)", url: "https://i.ibb.co/pvVyhPTT/pb-khung2-camera-pic.png", slots: 2 },
        { uid: "vt_pb2_06", name: "📸 Hai Tấm Xinh Xinh (2 ô)", url: "https://i.ibb.co/s8v3t3s/pb-khung2-anhdep.png", slots: 2 },
        { uid: "vt_pb2_07", name: "🎞️ Ký Ức Polaroid (2 ô)", url: "https://i.ibb.co/HL5vrTyB/pb-khung2-anhco.png", slots: 2 },
        { uid: "vt_pb2_08", name: "🚶 Hẹn Nhau Đi Chơi (2 ô)", url: "https://i.ibb.co/dJrDLFdR/pb-khung2-di-choi-thoi.png", slots: 2 },
        { uid: "vt_pb2_09", name: "👗 Lên Đồ Đi Chơi (2 ô)", url: "https://i.ibb.co/tptL8rTs/pb-khung2-len-do.png", slots: 2 },
        { uid: "vt_pb2_10", name: "📰 Tin Nóng Hôm Nay (2 ô)", url: "https://i.ibb.co/TxZz1LZP/pb-khung2-tin-nong.png", slots: 2 },
        { uid: "vt_pb2_11", name: "❤️ Tháng Ngày Bên Nhau (2 ô)", url: "https://i.ibb.co/nM9ck8n1/pb-khung2-thang-ngay-ben-nhau.png", slots: 2 },
        { uid: "vt_pb2_12", name: "📷 Góc Máy Thanh Xuân (2 ô)", url: "https://i.ibb.co/Q702sBD4/pb-khung2-may-anh.png", slots: 2 },
        { uid: "vt_pb2_13", name: "📰 The Tình Yêu Times (2 ô)", url: "https://i.ibb.co/cjj1b41/pb-khung2-thelove.png", slots: 2 },
        { uid: "vt_pb2_14", name: "👕 Outfit Check (2 ô)", url: "https://i.ibb.co/q33Y6XBt/pb-khung2-outfit.png", slots: 2 },
        { uid: "vt_pb2_15", name: "💌 Thư Tình Ngọt Ngào (2 ô)", url: "https://i.ibb.co/tGS73Cb/pb-khung2-thu-tinh.png", slots: 2 },
        { uid: "vt_pb2_16", name: "🛵 Cưới Vespa (2 ô)", url: "https://i.ibb.co/4Rc6t4wk/pb-khung2-cuoi-vespa.png", slots: 2 },
        { uid: "vt_pb2_17", name: "☁️ Cinnamoroll Đôi Mình (2 ô)", url: "https://i.ibb.co/cSXjLD1p/pb-khung2-cinnamoroll.png", slots: 2 },
        { uid: "vt_pb3_01", name: "🦌 Giáng Sinh Tuần Lộc (3 ô)", url: "https://i.ibb.co/prsH9f2D/pb-khung3-christmas1.png", slots: 3 },
        { uid: "vt_pb3_02", name: "🎄 Giáng Sinh Selfie (3 ô)", url: "https://i.ibb.co/mrXhxB8r/pb-khung3-christmas2.png", slots: 3 },
        { uid: "vt_pb3_03", name: "🎅 Ho Ho Ho! (3 ô)", url: "https://i.ibb.co/5x12NqMr/pb-khung3-christmas3.png", slots: 3 },
        { uid: "vt_pb3_04", name: "🩷 Chúng Mình Là Bạn (3 ô)", url: "https://i.ibb.co/1GjhMxjy/pb-khung3-we-are-friend.png", slots: 3 },
        { uid: "vt_pb3_05", name: "💙 Hương Vị Tình Yêu (3 ô)", url: "https://i.ibb.co/ccTcxLkh/pb-khung3-taste-of-love.png", slots: 3 },
        { uid: "vt_pb3_06", name: "🔍 Google: Tình Yêu Là Gì? (3 ô)", url: "https://i.ibb.co/CpXsvnD6/pb-khung3-google.png", slots: 3 },
        { uid: "vt_pb3_07", name: "📱 Photo iPhone (3 ô)", url: "https://i.ibb.co/rKjTNJGN/pb-khung3-photo-iphone.png", slots: 3 },
        { uid: "vt_pb3_08", name: "🎞️ Polaroid Kỷ Niệm (3 ô)", url: "https://i.ibb.co/KRmvDMv/pb-khung3-polaroid2.png", slots: 3 },
        { uid: "vt_pb3_09", name: "🐆 Da Báo (3 ô)", url: "https://i.ibb.co/60SxrSfM/pb-khung3-da-bao.png", slots: 3 },
        { uid: "vt_pb3_10", name: "✌️ Một Hai Ba (3 ô)", url: "https://i.ibb.co/SX2XNR2H/pb-khung3-mothaiba.png", slots: 3 },
        { uid: "vt_pb3_11", name: "☀️ Ngày Mai Tươi Sáng (3 ô)", url: "https://i.ibb.co/6JJ4bpRz/pb-khung3-ngay-mai-tuoi-sang.png", slots: 3 },
        { uid: "vt_pb3_12", name: "🌲 Memory Lane (3 ô)", url: "https://i.ibb.co/Z6qGH95K/pb-khung3-memory.png", slots: 3 },
        { uid: "vt_pb3_13", name: "🎵 Vinyl Memories (3 ô)", url: "https://i.ibb.co/Y4Wg5LLK/pb-khung3-Vinyl.png", slots: 3 },
        { uid: "vt_pb3_14", name: "📸 Polaroid Nhật Ký (3 ô)", url: "https://i.ibb.co/99qqLC2C/pb-khung3-Polaroid.png", slots: 3 },
        { uid: "vt_pb3_15", name: "✨ Photo Dump Hôm Nay (3 ô)", url: "https://i.ibb.co/ZpBk2qsn/pb-khung3-photodump.png", slots: 3 },
        { uid: "vt_pb3_16", name: "👯 Hội Bạn Thân (3 ô)", url: "https://i.ibb.co/r9FrQNN/pb-khung3-hoi-ban-than.png", slots: 3 },
        { uid: "vt_pb3_17", name: "💕 Hẹn Nhau Nha (3 ô)", url: "https://i.ibb.co/rGn7k7ZX/pb-khung3-hen-nha.png", slots: 3 },
        { uid: "vt_pb3_18", name: "❤️ Tình Yêu So Much (3 ô)", url: "https://i.ibb.co/VWBhSL5V/pb-khung3-love-so-much.png", slots: 3 },
        { uid: "vt_pb4_01", name: "🖍️ Shin-chan Vàng Dịu Nhẹ (2×2)", url: "https://i.ibb.co/M5ykBwLY/Starry-night-photobooth-frame-overlay-10-Nov-2026-1-44-am.png", slots: 4 },
        { uid: "vt_pb4_02", name: "💛 Vàng Ca-rô Năng Động (2×2)", url: "https://i.ibb.co/8D1zQZZ4/IMG-1855.jpg", slots: 4 },
        { uid: "vt_pb4_03", name: "💿 Thập Niên 2000 Giấy Xé Ánh Kim (2×2)", url: "https://i.ibb.co/35QkN6hR/IMG-1856.jpg", slots: 4 },
        { uid: "vt_pb4_04", name: "🌙 Đêm Trăng Sao Vàng Vàng Ánh Kim (2×2)", url: "https://i.ibb.co/WNVWHcdh/IMG-1858.jpg", slots: 4 },
        { uid: "vt_pb4_05", name: "🥳 Sinh Nhật Dịu Nhẹ Bóng Bay (2×2)", url: "https://i.ibb.co/v4HHC7kQ/IMG-1865.jpg", slots: 4 },
        { uid: "vt_pb4_06", name: "🎅 Giáng Sinh An Lành Kem Đỏ Đô (2×2)", url: "https://i.ibb.co/d0yGgZfT/IMG-1923.jpg", slots: 4 },
        { uid: "vt_pb4_07", name: "⛄ Chào Mùa Đông Băng Giá (2×2)", url: "https://i.ibb.co/p6bxLdvj/IMG-1925.jpg", slots: 4 },
        { uid: "vt_pb4_08", name: "🎄 Thư Giáng Sinh (4 ô)", url: "https://i.ibb.co/YF00nDj6/pb-khung4-merry-christmas.png", slots: 4 },
        { uid: "vt_pb4_09", name: "❄️ Giáng Sinh Tuyết Xanh (4 ô)", url: "https://i.ibb.co/SXTc7j3j/pb-khung4-christmas-palette.png", slots: 4 },
        { uid: "vt_pb4_10", name: "🎂 Sinh Nhật Thập Niên 2000 (4 ô)", url: "https://i.ibb.co/DfqT9Gvx/pb-khung4-happy-birthday.png", slots: 4 },
        { uid: "vt_pb4_11", name: "📕 Sổ Dán Ảnh Đỏ (4 ô)", url: "https://i.ibb.co/6cnQVdCQ/pb-khung4-scrapbook-do.png", slots: 4 },
        { uid: "vt_pb4_12", name: "💛 Likeble (4 ô)", url: "https://i.ibb.co/xKYkHGmF/pb-khung4-likeble.png", slots: 4 },
        { uid: "vt_pb4_13", name: "📸 Razzle Dazzle (4 ô)", url: "https://i.ibb.co/ZpdY2H71/pb-khung4-razzle.png", slots: 4 },
        { uid: "vt_pb4_14", name: "📰 Your Title (4 ô)", url: "https://i.ibb.co/35TDrj7n/pb-khung4-your-title.png", slots: 4 },
        { uid: "vt_pb4_15", name: "🎞️ Soulmate Cuộn Phim (4 ô)", url: "https://i.ibb.co/C3cyySQR/pb-khung4-soulmate-film.png", slots: 4 },
        { uid: "vt_pb4_16", name: "📸 Mimi Say Cheese (4 ô)", url: "https://i.ibb.co/sJHFq9j9/pb-khung4-mimi.png", slots: 4 },
        { uid: "vt_pb4_17", name: "🧚 Fairy Cuộn Phim (4 ô)", url: "https://i.ibb.co/BHrQGyPf/pb-khung4-fairy-film.png", slots: 4 },
        { uid: "vt_pb4_18", name: "📷 Foto Lush (4 ô)", url: "https://i.ibb.co/vx6CdPYc/pb-khung4-foto-lush.png", slots: 4 },
        { uid: "vt_pb4_19", name: "📷 Photoism (4 ô)", url: "https://i.ibb.co/bg1Dw53w/pb-khung4-photoism.png", slots: 4 },
        { uid: "vt_pb4_20", name: "⭐ Twinkle Booth (4 ô)", url: "https://i.ibb.co/fh9wYNX/pb-khung4-twinkle-booth.png", slots: 4 },
        { uid: "vt_pb4_21", name: "🎞️ Equinox Studio (4 ô)", url: "https://i.ibb.co/gZhnjZ7V/pb-khung4-equinox.png", slots: 4 },
        { uid: "vt_pb4_22", name: "💌 I Tình Yêu You (4 ô)", url: "https://i.ibb.co/Z1fb9Yh5/pb-khung4-i-love-you.png", slots: 4 },
        { uid: "vt_pb4_23", name: "🎞️ Cuộn Phim 35mm (4 ô)", url: "https://i.ibb.co/whHGH0MK/pb-khung4-film.png", slots: 4 },
        { uid: "vt_pb4_24", name: "🧥 Denim & Kem (4 ô)", url: "https://i.ibb.co/mCnq1mMS/pb-khung4-dream-cream.png", slots: 4 },
        { uid: "vt_pb4_25", name: "📒 Sổ Dán Ảnh Kỷ Niệm (4 ô)", url: "https://i.ibb.co/tTJdynGR/pb-khung4-scrapbook.png", slots: 4 },
        { uid: "vt_pb4_26", name: "🩷 So Cool (4 ô)", url: "https://i.ibb.co/FqKGm5qJ/pb-khung4-so-cool.png", slots: 4 },
        { uid: "vt_pb4_27", name: "🍓 Berry Days (4 ô)", url: "https://i.ibb.co/7dbRpNJX/pb-khung4-berry-days.png", slots: 4 },
        { uid: "vt_pb4_28", name: "💜 Happy Snap (4 ô)", url: "https://i.ibb.co/pBjNNLqC/pb-khung4-happy-snap.png", slots: 4 },
        { uid: "vt_pb4_29", name: "☁️ Sky Diary (4 ô)", url: "https://i.ibb.co/bjqY3RKJ/pb-khung4-sky-diary.png", slots: 4 },
        { uid: "vt_pb4_30", name: "🎀 Chụp Ghép 4 ô", url: "https://i.ibb.co/hxppY9Lp/pb-khung4-4cut.png", slots: 4 },
        { uid: "vt_pb4_31", name: "💿 Chụp Ghép Thập Niên 2000 Holo (4 ô)", url: "https://i.ibb.co/JFQQGLpm/pb-khung4-holo-4cut.png", slots: 4 },
        { uid: "vt_pb4_32", name: "📜 Chụp Ghép Sổ Dán Ảnh (4 ô)", url: "https://i.ibb.co/gLBgvDvc/pb-khung4-scrapbook-ripped-4cut.png", slots: 4 },
        { uid: "vt_pb4_33", name: "📄 Chụp Ghép Ripped Paper (4 ô)", url: "https://i.ibb.co/fwX2kqn/pb-khung4-ripped-paper-4cut.png", slots: 4 },
        { uid: "vt_pb4_34", name: "👖 Chụp Ghép Denim 4 ô", url: "https://i.ibb.co/pvhMQFqf/pb-khung4-denim-ripped-2x2.png", slots: 4 },
        { uid: "vt_pb4_35", name: "🌌 Đêm Đầy Sao (4 ô)", url: "https://i.ibb.co/mL95gjC/pb-khung4-dem-day-sao.png", slots: 4 },
        { uid: "vt_pb4_36", name: "🦆 Vịt Đi Dã Ngoại (4 ô)", url: "https://i.ibb.co/nN6103DG/pb-khung4-vit-da-ngoai.png", slots: 4 },
        { uid: "vt_pb4_37", name: "🥑 Bơ Xanh Mơ Màng (4 ô)", url: "https://i.ibb.co/gLc8TZwf/pb-khung4-bo-xanh.png", slots: 4 },
        { uid: "vt_pb4_38", name: "🐶 Snoopy & Bạn Bè (4 ô)", url: "https://i.ibb.co/LXxNrSWy/pb-khung4-snoopy.png", slots: 4 },
        { uid: "vt_pb4_39", name: "🎨 Hội Bạn Hoạt Hình (4 ô)", url: "https://i.ibb.co/sJRdg8vh/pb-khung4-hoi-ban-hoat-hinh.png", slots: 4 },
        { uid: "vt_pb4_40", name: "🦖 Khủng Long Dịu Nhẹ (4 ô)", url: "https://i.ibb.co/b80KZ2r/pb-khung4-khung-long-pastel.png", slots: 4 },
        { uid: "vt_pb4_41", name: "💜 BT21 Disco Tím (4 ô)", url: "https://i.ibb.co/WNH28JC3/pb-khung4-bt21-tim.png", slots: 4 },
        { uid: "vt_pb4_42", name: "🍪 Gấu Bánh Cookie (4 ô)", url: "https://i.ibb.co/KcWGRbgf/pb-khung4-gau-cookie.png", slots: 4 },
        { uid: "vt_pb4_43", name: "🧋 Capybara Trà Sữa (4 ô)", url: "https://i.ibb.co/MKRWvmk/pb-khung4-capybara-tra-sua.png", slots: 4 },
        { uid: "vt_pb4_44", name: "🍮 Tiệm Pudding Vàng (4 ô)", url: "https://i.ibb.co/hJCbLyLh/pb-khung4-pudding-vang.png", slots: 4 },
        { uid: "vt_pb4_45", name: "🥐 Tiệm Bánh Mèo Mơ (4 ô)", url: "https://i.ibb.co/ync3BpkT/pb-khung4-meo-tiem-banh.png", slots: 4 },
        { uid: "vt_pb4_46", name: "☁️ Cinnamoroll Mây Xanh (4 ô)", url: "https://i.ibb.co/yBh25xPx/pb-khung4-cinnamoroll-may-xanh.png", slots: 4 },
        { uid: "vt_pb4_47", name: "🍌 Minions Tinh Nghịch (4 ô)", url: "https://i.ibb.co/bR1fJD0y/pb-khung4-minions.png", slots: 4 },
        { uid: "vt_pb4_48", name: "🍯 Tiệm Bánh Mật Ong (4 ô)", url: "https://i.ibb.co/gZDMzLDT/pb-khung4-tiem-banh-mat-ong.png", slots: 4 },
        { uid: "vt_pb4_49", name: "🌿 Totoro Rừng Xanh (4 ô)", url: "https://i.ibb.co/tPCXrzN5/pb-khung4-totoro-rung-xanh.png", slots: 4 },
        { uid: "vt_pb4_50", name: "🖤 Kuromi Nơ Tím (4 ô)", url: "https://i.ibb.co/cKSc7sw5/pb-khung4-kuromi-no-tim.png", slots: 4 },
        { uid: "vt_pb4_51", name: "🌈 Cún Vàng Cầu Vồng (4 ô)", url: "https://i.ibb.co/Lh9qXCC9/pb-khung4-cho-vang-cau-vong.png", slots: 4 },
        { uid: "vt_pb4_52", name: "🔍 Conan Thám Tử Nhí (4 ô)", url: "https://i.ibb.co/dsTmhh0d/pb-khung4-conan-trinh-tham.png", slots: 4 },
        { uid: "vt_pb4_53", name: "🍓 Thỏ Dâu Tây (4 ô)", url: "https://i.ibb.co/W4YZVHZW/pb-khung4-tho-dau-tay.png", slots: 4 },
        { uid: "vt_pb4_54", name: "👼 Cinnamoroll Thiên Thần (4 ô)", url: "https://i.ibb.co/4R5c4s7y/pb-khung4-cinnamoroll-thien-than.png", slots: 4 },
        { uid: "vt_pb4_55", name: "❤️ BT21 Rực Rỡ (4 ô)", url: "https://i.ibb.co/vvY4RYsS/pb-khung4-bt21-do.png", slots: 4 },
        { uid: "vt_pb4_56", name: "☕ Capybara Tiệm Cà Phê (4 ô)", url: "https://i.ibb.co/60jQ2f3f/pb-khung4-capybara-ca-phe.png", slots: 4 },
        { uid: "vt_pb4_57", name: "🎀 My Melody Hồng (4 ô)", url: "https://i.ibb.co/Pv8yJvcp/pb-khung4-my-melody-hong.png", slots: 4 },
        { uid: "vt_pb4_58", name: "🧋 Loopy Trà Sữa (4 ô)", url: "https://i.ibb.co/bjt3cQ70/pb-khung4-loopy-tra-sua.png", slots: 4 },
        { uid: "vt_pb4_59", name: "🐨 Koala Ngủ Trên Mây (4 ô)", url: "https://i.ibb.co/RknLZ8Sf/pb-khung4-koala-may-xanh.png", slots: 4 },
        { uid: "vt_pb4_60", name: "🌱 Totoro Khu Vườn Nhỏ (4 ô)", url: "https://i.ibb.co/bMP3vp4d/pb-khung4-totoro.png", slots: 4 },
        { uid: "vt_pb4_61", name: "💜 Kuromi Tím Mộng Mơ (4 ô)", url: "https://i.ibb.co/wNMKRFpn/pb-khung4-kuromi-tim.png", slots: 4 },
        { uid: "vt_pb4_62", name: "🌙 Gấu Ngủ Trăng Sao (4 ô)", url: "https://i.ibb.co/1GpMwDVm/pb-khung4-gau-ngu-trang-sao.png", slots: 4 },
        { uid: "vt_pb4_63", name: "🎉 BT21 Tiệc Tùng (4 ô)", url: "https://i.ibb.co/Y4JGdtRB/pb-khung4-bt21-party.png", slots: 4 },
        { uid: "vt_pb4_64", name: "📘 Sổ Dán Ảnh Xanh Dịu (4 ô)", url: "https://i.ibb.co/xK7ybYPr/pb-khung4-scrapbook-xanh.png", slots: 4 },
        { uid: "vt_pb4_65", name: "🌼 Vịt Trong Vườn Hoa (4 ô)", url: "https://i.ibb.co/MxSWVFWS/pb-khung4-vit-vuon-hoa.png", slots: 4 },
        { uid: "vt_pb4_66", name: "💜 BTS Tím Yêu Thương (4 ô)", url: "https://i.ibb.co/rGvvfDv4/pb-khung4-bts.png", slots: 4 },
        { uid: "vt_pb4_67", name: "🕵️ Conan Phá Án (4 ô)", url: "https://i.ibb.co/4nYH8Mvr/pb-khung4-conan.png", slots: 4 },
        { uid: "vt_pb4_68", name: "🩵 CORTIS Xanh Thanh Xuân (4 ô)", url: "https://i.ibb.co/Vp0QWcj7/pb-khung4-cortis.png", slots: 4 },
        { uid: "vt_pb4_69", name: "🔔 Doraemon & Hội Bạn (4 ô)", url: "https://i.ibb.co/kVKFrSc4/pb-khung4-doraemon.png", slots: 4 },
        { uid: "vt_pb4_70", name: "🐉 Dragon Ball Bùng Nổ (4 ô)", url: "https://i.ibb.co/zWfhzwzL/pb-khung4-dragon-ball.png", slots: 4 },
        { uid: "vt_pb4_71", name: "🏴‍☠️ One Piece Ra Khơi (4 ô)", url: "https://i.ibb.co/ymBz6PxW/pb-khung4-one-piece.png", slots: 4 },
        { uid: "vt_pb4_72", name: "🌙 Thủy Thủ Mặt Trăng (4 ô)", url: "https://i.ibb.co/rGYcQ96C/pb-khung4-thuy-thu-mat-trang.png", slots: 4 },
        { uid: "vt_pb4_73", name: "🌈 Shin Cậu Bé Bút Chì (4 ô)", url: "https://i.ibb.co/Mks6JYLR/pb-khung4-shin-cau-vong.png", slots: 4 }
    ];

    var vtPbFilters = [];
    var vtPbPicker = [];
    var vtPbGroups = [];

    (function () {
        var i, f, th;
        for (i = 0; i < VT_PB_FRAMES.length; i++) {
            f = VT_PB_FRAMES[i];
            th = VT_PB_THEME[f.slots] || VT_PB_THEME[4];
            vtPbFilters.push({
                uid: f.uid,
                id: f.uid,
                name: f.name,
                category: "Photobooth",
                slots: f.slots,
                grid: th.grid,
                style: "cutout",
                filterType: "cutout",
                overlay: true,
                imageUrl: f.url,
                overlayImageUrl: f.url,
                frameUrl: f.url,
                colors: th.colors,
                tintColor: th.tint,
                textColor: "#FFFFFF",
                goldOnly: false,
                requiresGold: false,
                icon: { url: f.url, sfSymbol: f.slots >= 4 ? "square.grid.2x2.fill" : "photo.on.rectangle", emoji: "" },
                sortOrder: i
            });
            vtPbPicker.push(f.uid);
        }

        var order = [1, 2, 3, 4];
        for (var g = 0; g < order.length; g++) {
            var n = order[g];
            var ids = [];
            for (i = 0; i < VT_PB_FRAMES.length; i++) {
                if (VT_PB_FRAMES[i].slots === n) ids.push(VT_PB_FRAMES[i].uid);
            }
            if (!ids.length) continue;
            th = VT_PB_THEME[n];
            vtPbGroups.push({
                id: "group_pb_" + n,
                name: th.label + " 📸",
                title: { en: th.label + " 📸", vi: th.label + " 📸" },
                slots: n,
                icon: { sfSymbol: n >= 4 ? "square.grid.2x2.fill" : "photo.on.rectangle", emoji: "" },
                filterIds: ids,
                filter_ids: ids,
                count: ids.length,
                sortOrder: g
            });
        }
    })();

    var vtPbConfig = {
        showFilterButton: true,
        show_filter_button: true,
        allowsCustomFilters: true,
        allows_custom_filters: true,
        sheetEnabled: true,
        sheet_enabled: true,
        openSheetImmediately: false,
        open_sheet_immediately: false,
        photoboothEnabled: true,
        photobooth_enabled: true,
        lockFiltersBehindGold: false,
        lock_filters_behind_gold: false,
        maxSlots: 4,
        total: vtPbFilters.length,
        pickerFilters: vtPbPicker,
        picker_filters: vtPbPicker,
        filterGroups: vtPbGroups,
        remoteFilters: vtPbFilters,
        filters: vtPbFilters
    };

    // Bản gọn cho key photobooth_filters (đủ để app/tool khác đọc, không lặp cục config)
    var vtPbCompact = [];
    for (var ci = 0; ci < VT_PB_FRAMES.length; ci++) {
        var cf = VT_PB_FRAMES[ci];
        vtPbCompact.push({
            uid: cf.uid, name: cf.name, url: cf.url, slots: cf.slots,
            style: "cutout", overlay: true, overlayImageUrl: cf.url, frameUrl: cf.url
        });
    }

    // Bật cờ đồng bộ: feature_gates + upsell_features + entries (không nửa bật nửa tắt)
    try {
        var fg = {};
        try { fg = JSON.parse(obj.entries.feature_gates || "{}") || {}; } catch (e1) { fg = {}; }
        fg.camera_filters = "enabled";
        fg.camera_filter = "enabled";
        fg.camera_filter_sheet = "enabled";
        fg.camera_filter_picker = "enabled";
        fg.filters = "enabled";
        fg.filter = "enabled";
        fg.photobooth = "enabled";
        fg.photobooth_filters = "enabled";
        fg.photobooth_frames = "enabled";
        obj.entries.feature_gates = JSON.stringify(fg);
    } catch (e2) {}

    try {
        var uf = {};
        try { uf = JSON.parse(obj.entries.upsell_features || "{}") || {}; } catch (e3) { uf = {}; }
        uf.camera_filters = false;
        uf.camera_filter = false;
        uf.filters = false;
        uf.filter = false;
        uf.photobooth = false;
        uf.photobooth_filters = false;
        obj.entries.upsell_features = JSON.stringify(uf);
    } catch (e4) {}

    Object.assign(obj.entries, {
        photobooth_enabled: "true",
        photobooth_frames_enabled: "true",
        photobooth_filters_enabled: "true",
        photobooth_4cut_enabled: "true",
        photobooth_max_slots: "4",
        photobooth_frame_count: String(VT_PB_FRAMES.length),
        photobooth_gold_only: "false",
        photobooth_requires_gold: "false",
        photobooth_paywall_enabled: "false",
        camera_filter_config: JSON.stringify(vtPbConfig),
        photobooth_filters: JSON.stringify(vtPbCompact),
        photobooth_frames: JSON.stringify(VT_PB_FRAMES),
        photobooth_groups: JSON.stringify(vtPbGroups),
        camera_filter_enabled: "true",
        camera_filters_enabled: "true",
        camera_filter_sheet_enabled: "true",
        camera_filter_picker_enabled: "true",
        camera_filter_selection_enabled: "true",
        camera_filter_sheet_selection_enabled: "true",
        sheet_filters_selectable: "true",
        dismiss_filter_sheet_on_select: "true",
        allows_custom_filters: "true",
        free_filters_enabled: "true",
        all_filters_free: "true",
        unlocked_filters: "true",
        camera_filter_gold_only: "false",
        camera_filters_gold_only: "false",
        filter_paywall_enabled: "false",
        camera_filter_paywall_enabled: "false",
        filter_upsell_enabled: "false",
        require_gold_for_filters: "false",
        max_camera_filters: "200",
        camera_filter_max_count: "200"
    });
}

$done({ body: JSON.stringify(obj) });
