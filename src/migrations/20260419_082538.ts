import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_articles_blocks_latest_articles_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_articles_blocks_latest_articles_button_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_articles_blocks_stats_block_items_icon_type" AS ENUM('upload', 'icon');
  CREATE TYPE "public"."enum_articles_blocks_stats_block_items_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_articles_blocks_stats_block_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_articles_blocks_stats_block_width" AS ENUM('full', 'contained');
  CREATE TYPE "public"."enum_articles_blocks_stats_block_alignment" AS ENUM('spread', 'center', 'left', 'right', 'even');
  CREATE TYPE "public"."enum_articles_blocks_stats_block_gap" AS ENUM('sp-sm', 'sp-md', 'sp-lg', 'sp-xl', 'section', 'section-lg');
  CREATE TYPE "public"."enum_articles_blocks_quick_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_quick_links_variant" AS ENUM('image', 'text');
  CREATE TYPE "public"."enum_articles_blocks_quick_links_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_articles_blocks_quick_links_size" AS ENUM('xs', 'sm', 'md', 'lg', 'original');
  CREATE TYPE "public"."enum_articles_blocks_section_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_articles_blocks_compact_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_compact_card_size" AS ENUM('xs', 'sm', 'md', 'lg', 'original');
  CREATE TYPE "public"."enum_articles_blocks_icon_block_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_articles_blocks_icon_block_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_articles_blocks_icon_block_shape" AS ENUM('none', 'circle', 'square', 'rounded', 'diamond', 'hexagon');
  CREATE TYPE "public"."enum_articles_blocks_icon_block_size" AS ENUM('xs', 'sm', 'default', 'md', 'lg', 'xl');
  CREATE TYPE "public"."enum__articles_v_blocks_latest_articles_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum__articles_v_blocks_latest_articles_button_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum__articles_v_blocks_stats_block_items_icon_type" AS ENUM('upload', 'icon');
  CREATE TYPE "public"."enum__articles_v_blocks_stats_block_items_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum__articles_v_blocks_stats_block_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum__articles_v_blocks_stats_block_width" AS ENUM('full', 'contained');
  CREATE TYPE "public"."enum__articles_v_blocks_stats_block_alignment" AS ENUM('spread', 'center', 'left', 'right', 'even');
  CREATE TYPE "public"."enum__articles_v_blocks_stats_block_gap" AS ENUM('sp-sm', 'sp-md', 'sp-lg', 'sp-xl', 'section', 'section-lg');
  CREATE TYPE "public"."enum__articles_v_blocks_quick_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_quick_links_variant" AS ENUM('image', 'text');
  CREATE TYPE "public"."enum__articles_v_blocks_quick_links_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum__articles_v_blocks_quick_links_size" AS ENUM('xs', 'sm', 'md', 'lg', 'original');
  CREATE TYPE "public"."enum__articles_v_blocks_section_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum__articles_v_blocks_compact_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_compact_card_size" AS ENUM('xs', 'sm', 'md', 'lg', 'original');
  CREATE TYPE "public"."enum__articles_v_blocks_icon_block_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum__articles_v_blocks_icon_block_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum__articles_v_blocks_icon_block_shape" AS ENUM('none', 'circle', 'square', 'rounded', 'diamond', 'hexagon');
  CREATE TYPE "public"."enum__articles_v_blocks_icon_block_size" AS ENUM('xs', 'sm', 'default', 'md', 'lg', 'xl');
  CREATE TYPE "public"."enum_contacts_blocks_cta_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_cta_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_contacts_blocks_cta_accent_color" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_flex_content_columns_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_contacts_blocks_flex_content_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_flex_content_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_contacts_blocks_flex_content_row_gap" AS ENUM('none', 'tight', 'default', 'wide');
  CREATE TYPE "public"."enum_contacts_blocks_latest_articles_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_latest_articles_button_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_stats_block_items_icon_type" AS ENUM('upload', 'icon');
  CREATE TYPE "public"."enum_contacts_blocks_stats_block_items_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_contacts_blocks_stats_block_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_stats_block_width" AS ENUM('full', 'contained');
  CREATE TYPE "public"."enum_contacts_blocks_stats_block_alignment" AS ENUM('spread', 'center', 'left', 'right', 'even');
  CREATE TYPE "public"."enum_contacts_blocks_stats_block_gap" AS ENUM('sp-sm', 'sp-md', 'sp-lg', 'sp-xl', 'section', 'section-lg');
  CREATE TYPE "public"."enum_contacts_blocks_quick_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_quick_links_variant" AS ENUM('image', 'text');
  CREATE TYPE "public"."enum_contacts_blocks_quick_links_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_quick_links_size" AS ENUM('xs', 'sm', 'md', 'lg', 'original');
  CREATE TYPE "public"."enum_contacts_blocks_section_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_gallery_display_mode" AS ENUM('grid', 'carousel');
  CREATE TYPE "public"."enum_contacts_blocks_gallery_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum_contacts_blocks_gallery_button_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_feature_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_feature_card_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_contacts_blocks_feature_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_feature_card_size" AS ENUM('xs', 'sm', 'md', 'lg');
  CREATE TYPE "public"."enum_contacts_blocks_logo_grid_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_logo_grid_columns" AS ENUM('3', '4', '5', '6', '7', '8');
  CREATE TYPE "public"."enum_contacts_blocks_testimonial_items_source" AS ENUM('external', 'internal');
  CREATE TYPE "public"."enum_contacts_blocks_testimonial_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_testimonial_columns" AS ENUM('1', '2');
  CREATE TYPE "public"."enum_contacts_blocks_testimonial_size" AS ENUM('xs', 'sm', 'md', 'lg');
  CREATE TYPE "public"."enum_contacts_blocks_container_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_container_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_contacts_blocks_container_width" AS ENUM('contained', 'full');
  CREATE TYPE "public"."enum_contacts_blocks_container_background_override" AS ENUM('none', 'black', 'darkGray', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_notice_card_cards_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_contacts_blocks_notice_card_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_notice_card_variant" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_link_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_link_card_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_contacts_blocks_link_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_link_card_size" AS ENUM('xs', 'sm', 'md', 'lg');
  CREATE TYPE "public"."enum_contacts_blocks_icon_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_icon_card_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_contacts_blocks_icon_card_size" AS ENUM('xs', 'sm', 'md', 'lg');
  CREATE TYPE "public"."enum_contacts_blocks_event_list_events_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_event_list_size" AS ENUM('xs', 'sm', 'md', 'lg');
  CREATE TYPE "public"."enum_contacts_blocks_image_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_image_link_size" AS ENUM('xs', 'sm', 'md', 'lg', 'original');
  CREATE TYPE "public"."enum_contacts_blocks_compact_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_compact_card_size" AS ENUM('xs', 'sm', 'md', 'lg', 'original');
  CREATE TYPE "public"."enum_contacts_blocks_image_text_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_contacts_blocks_image_text_size_mode" AS ENUM('original', 'fixed', 'ratio');
  CREATE TYPE "public"."enum_contacts_blocks_image_text_aspect_ratio" AS ENUM('1:1', '4:3', '3:2', '16:9', '21:9', '4:5', '3:4', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_image_text_fit" AS ENUM('crop', 'contain');
  CREATE TYPE "public"."enum_contacts_blocks_timeline_items_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_icon_block_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_contacts_blocks_icon_block_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_contacts_blocks_icon_block_shape" AS ENUM('none', 'circle', 'square', 'rounded', 'diamond', 'hexagon');
  CREATE TYPE "public"."enum_contacts_blocks_icon_block_size" AS ENUM('xs', 'sm', 'default', 'md', 'lg', 'xl');
  CREATE TYPE "public"."enum_subjects_blocks_cta_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_cta_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_subjects_blocks_cta_accent_color" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_flex_content_columns_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_subjects_blocks_flex_content_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_flex_content_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_subjects_blocks_flex_content_row_gap" AS ENUM('none', 'tight', 'default', 'wide');
  CREATE TYPE "public"."enum_subjects_blocks_latest_articles_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_latest_articles_button_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_stats_block_items_icon_type" AS ENUM('upload', 'icon');
  CREATE TYPE "public"."enum_subjects_blocks_stats_block_items_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_subjects_blocks_stats_block_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_stats_block_width" AS ENUM('full', 'contained');
  CREATE TYPE "public"."enum_subjects_blocks_stats_block_alignment" AS ENUM('spread', 'center', 'left', 'right', 'even');
  CREATE TYPE "public"."enum_subjects_blocks_stats_block_gap" AS ENUM('sp-sm', 'sp-md', 'sp-lg', 'sp-xl', 'section', 'section-lg');
  CREATE TYPE "public"."enum_subjects_blocks_quick_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_quick_links_variant" AS ENUM('image', 'text');
  CREATE TYPE "public"."enum_subjects_blocks_quick_links_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_quick_links_size" AS ENUM('xs', 'sm', 'md', 'lg', 'original');
  CREATE TYPE "public"."enum_subjects_blocks_section_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_feature_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_feature_card_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_subjects_blocks_feature_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_feature_card_size" AS ENUM('xs', 'sm', 'md', 'lg');
  CREATE TYPE "public"."enum_subjects_blocks_logo_grid_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_logo_grid_columns" AS ENUM('3', '4', '5', '6', '7', '8');
  CREATE TYPE "public"."enum_subjects_blocks_testimonial_items_source" AS ENUM('external', 'internal');
  CREATE TYPE "public"."enum_subjects_blocks_testimonial_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_testimonial_columns" AS ENUM('1', '2');
  CREATE TYPE "public"."enum_subjects_blocks_testimonial_size" AS ENUM('xs', 'sm', 'md', 'lg');
  CREATE TYPE "public"."enum_subjects_blocks_container_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_container_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_subjects_blocks_container_width" AS ENUM('contained', 'full');
  CREATE TYPE "public"."enum_subjects_blocks_container_background_override" AS ENUM('none', 'black', 'darkGray', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_notice_card_cards_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_subjects_blocks_notice_card_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_notice_card_variant" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_link_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_link_card_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_subjects_blocks_link_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_link_card_size" AS ENUM('xs', 'sm', 'md', 'lg');
  CREATE TYPE "public"."enum_subjects_blocks_icon_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_icon_card_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_subjects_blocks_icon_card_size" AS ENUM('xs', 'sm', 'md', 'lg');
  CREATE TYPE "public"."enum_subjects_blocks_event_list_events_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_event_list_size" AS ENUM('xs', 'sm', 'md', 'lg');
  CREATE TYPE "public"."enum_subjects_blocks_image_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_image_link_size" AS ENUM('xs', 'sm', 'md', 'lg', 'original');
  CREATE TYPE "public"."enum_subjects_blocks_compact_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_compact_card_size" AS ENUM('xs', 'sm', 'md', 'lg', 'original');
  CREATE TYPE "public"."enum_subjects_blocks_image_text_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_subjects_blocks_image_text_size_mode" AS ENUM('original', 'fixed', 'ratio');
  CREATE TYPE "public"."enum_subjects_blocks_image_text_aspect_ratio" AS ENUM('1:1', '4:3', '3:2', '16:9', '21:9', '4:5', '3:4', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_image_text_fit" AS ENUM('crop', 'contain');
  CREATE TYPE "public"."enum_subjects_blocks_timeline_items_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_icon_block_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_subjects_blocks_icon_block_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_subjects_blocks_icon_block_shape" AS ENUM('none', 'circle', 'square', 'rounded', 'diamond', 'hexagon');
  CREATE TYPE "public"."enum_subjects_blocks_icon_block_size" AS ENUM('xs', 'sm', 'default', 'md', 'lg', 'xl');
  CREATE TABLE "articles_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"enable_intro" boolean,
  	"intro_content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_latest_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"card_style" "enum_articles_blocks_latest_articles_card_style" DEFAULT 'secondary',
  	"button_style" "enum_articles_blocks_latest_articles_button_style" DEFAULT 'outline',
  	"category_id" integer,
  	"limit" numeric DEFAULT 3,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_latest_articles_locales" (
  	"heading" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_stats_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_type" "enum_articles_blocks_stats_block_items_icon_type" DEFAULT 'upload',
  	"icon_image_id" integer,
  	"icon" "enum_articles_blocks_stats_block_items_icon"
  );
  
  CREATE TABLE "articles_blocks_stats_block_items_locales" (
  	"value" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_stats_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_articles_blocks_stats_block_style" DEFAULT 'secondary',
  	"width" "enum_articles_blocks_stats_block_width" DEFAULT 'full',
  	"alignment" "enum_articles_blocks_stats_block_alignment" DEFAULT 'spread',
  	"gap" "enum_articles_blocks_stats_block_gap" DEFAULT 'sp-lg',
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_stats_block_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_articles_blocks_quick_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"variant" "enum_articles_blocks_quick_links_variant" DEFAULT 'image',
  	"image_id" integer,
  	"style" "enum_articles_blocks_quick_links_style" DEFAULT 'secondary',
  	"size" "enum_articles_blocks_quick_links_size" DEFAULT 'original',
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_quick_links_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_articles_blocks_section_style" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_section_locales" (
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_compact_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_articles_blocks_compact_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"size" "enum_articles_blocks_compact_card_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_compact_card_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_icon_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_articles_blocks_icon_block_icon",
  	"style" "enum_articles_blocks_icon_block_style" DEFAULT 'primary',
  	"shape" "enum_articles_blocks_icon_block_shape" DEFAULT 'circle',
  	"size" "enum_articles_blocks_icon_block_size" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"enable_intro" boolean,
  	"intro_content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_latest_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"card_style" "enum__articles_v_blocks_latest_articles_card_style" DEFAULT 'secondary',
  	"button_style" "enum__articles_v_blocks_latest_articles_button_style" DEFAULT 'outline',
  	"category_id" integer,
  	"limit" numeric DEFAULT 3,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_latest_articles_locales" (
  	"heading" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_stats_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_type" "enum__articles_v_blocks_stats_block_items_icon_type" DEFAULT 'upload',
  	"icon_image_id" integer,
  	"icon" "enum__articles_v_blocks_stats_block_items_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_stats_block_items_locales" (
  	"value" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_stats_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__articles_v_blocks_stats_block_style" DEFAULT 'secondary',
  	"width" "enum__articles_v_blocks_stats_block_width" DEFAULT 'full',
  	"alignment" "enum__articles_v_blocks_stats_block_alignment" DEFAULT 'spread',
  	"gap" "enum__articles_v_blocks_stats_block_gap" DEFAULT 'sp-lg',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_stats_block_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__articles_v_blocks_quick_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"variant" "enum__articles_v_blocks_quick_links_variant" DEFAULT 'image',
  	"image_id" integer,
  	"style" "enum__articles_v_blocks_quick_links_style" DEFAULT 'secondary',
  	"size" "enum__articles_v_blocks_quick_links_size" DEFAULT 'original',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_quick_links_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__articles_v_blocks_section_style" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_section_locales" (
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_compact_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum__articles_v_blocks_compact_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"size" "enum__articles_v_blocks_compact_card_size" DEFAULT 'md',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_compact_card_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_icon_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__articles_v_blocks_icon_block_icon",
  	"style" "enum__articles_v_blocks_icon_block_style" DEFAULT 'primary',
  	"shape" "enum__articles_v_blocks_icon_block_shape" DEFAULT 'circle',
  	"size" "enum__articles_v_blocks_icon_block_size" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_contacts_blocks_cta_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL,
  	"link_appearance" "enum_contacts_blocks_cta_links_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "contacts_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"accent_color" "enum_contacts_blocks_cta_accent_color" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_cta_locales" (
  	"heading" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_flex_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" numeric DEFAULT 50 NOT NULL,
  	"padding" "enum_contacts_blocks_flex_content_columns_padding" DEFAULT 'sm'
  );
  
  CREATE TABLE "contacts_blocks_flex_content_columns_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_flex_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_contacts_blocks_flex_content_style" DEFAULT 'none',
  	"padding" "enum_contacts_blocks_flex_content_padding" DEFAULT 'none',
  	"row_gap" "enum_contacts_blocks_flex_content_row_gap" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_flex_content_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form_id" integer NOT NULL,
  	"enable_intro" boolean,
  	"intro_content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_latest_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"card_style" "enum_contacts_blocks_latest_articles_card_style" DEFAULT 'secondary',
  	"button_style" "enum_contacts_blocks_latest_articles_button_style" DEFAULT 'outline',
  	"category_id" integer,
  	"limit" numeric DEFAULT 3,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_latest_articles_locales" (
  	"heading" varchar NOT NULL,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_stats_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_type" "enum_contacts_blocks_stats_block_items_icon_type" DEFAULT 'upload',
  	"icon_image_id" integer,
  	"icon" "enum_contacts_blocks_stats_block_items_icon"
  );
  
  CREATE TABLE "contacts_blocks_stats_block_items_locales" (
  	"value" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_stats_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_contacts_blocks_stats_block_style" DEFAULT 'secondary',
  	"width" "enum_contacts_blocks_stats_block_width" DEFAULT 'full',
  	"alignment" "enum_contacts_blocks_stats_block_alignment" DEFAULT 'spread',
  	"gap" "enum_contacts_blocks_stats_block_gap" DEFAULT 'sp-lg',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_stats_block_locales" (
  	"heading" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_contacts_blocks_quick_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"variant" "enum_contacts_blocks_quick_links_variant" DEFAULT 'image' NOT NULL,
  	"image_id" integer,
  	"style" "enum_contacts_blocks_quick_links_style" DEFAULT 'secondary',
  	"size" "enum_contacts_blocks_quick_links_size" DEFAULT 'original',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_quick_links_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_contacts_blocks_section_style" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_section_locales" (
  	"heading" varchar NOT NULL,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"display_mode" "enum_contacts_blocks_gallery_display_mode" DEFAULT 'grid',
  	"columns" "enum_contacts_blocks_gallery_columns" DEFAULT '3',
  	"button_style" "enum_contacts_blocks_gallery_button_style" DEFAULT 'outline',
  	"visible_rows" numeric DEFAULT 1,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_contact_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_feature_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_contacts_blocks_feature_card_style" DEFAULT 'secondary',
  	"image_position" "enum_contacts_blocks_feature_card_image_position" DEFAULT 'left',
  	"image_id" integer NOT NULL,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum_contacts_blocks_feature_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"size" "enum_contacts_blocks_feature_card_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_feature_card_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_logo_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum_contacts_blocks_logo_grid_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "contacts_blocks_logo_grid_items_locales" (
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_contacts_blocks_logo_grid_columns" DEFAULT '8',
  	"grayscale" boolean DEFAULT true,
  	"show_descriptions" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_bar_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" numeric DEFAULT 100 NOT NULL,
  	"lightness" numeric DEFAULT 50 NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_bar_list_items_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_bar_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_testimonial_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_contacts_blocks_testimonial_items_source" DEFAULT 'external' NOT NULL,
  	"contact_id" integer,
  	"avatar_id" integer
  );
  
  CREATE TABLE "contacts_blocks_testimonial_items_locales" (
  	"name" varchar,
  	"subtitle" varchar,
  	"quote" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_testimonial" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_contacts_blocks_testimonial_style" DEFAULT 'secondary',
  	"columns" "enum_contacts_blocks_testimonial_columns" DEFAULT '1',
  	"size" "enum_contacts_blocks_testimonial_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_container" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_contacts_blocks_container_style" DEFAULT 'secondary',
  	"padding" "enum_contacts_blocks_container_padding" DEFAULT 'default',
  	"width" "enum_contacts_blocks_container_width" DEFAULT 'contained',
  	"rounded" boolean DEFAULT false,
  	"background_override" "enum_contacts_blocks_container_background_override" DEFAULT 'none',
  	"custom_background_color" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_container_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_notice_card_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"icon" "enum_contacts_blocks_notice_card_cards_icon",
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum_contacts_blocks_notice_card_cards_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "contacts_blocks_notice_card_cards_locales" (
  	"title" varchar NOT NULL,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_notice_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_contacts_blocks_notice_card_variant" DEFAULT 'dark',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_link_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_contacts_blocks_link_card_style" DEFAULT 'secondary',
  	"image_id" integer,
  	"icon" "enum_contacts_blocks_link_card_icon",
  	"link_type" "enum_contacts_blocks_link_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"size" "enum_contacts_blocks_link_card_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_link_card_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_icon_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_contacts_blocks_icon_card_style" DEFAULT 'secondary',
  	"icon" "enum_contacts_blocks_icon_card_icon" NOT NULL,
  	"size" "enum_contacts_blocks_icon_card_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_icon_card_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_event_list_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum_contacts_blocks_event_list_events_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "contacts_blocks_event_list_events_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_event_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_month_headings" boolean DEFAULT true,
  	"size" "enum_contacts_blocks_event_list_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_event_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_image_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"link_type" "enum_contacts_blocks_image_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"size" "enum_contacts_blocks_image_link_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_image_link_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_compact_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_contacts_blocks_compact_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"size" "enum_contacts_blocks_compact_card_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_compact_card_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"image_position" "enum_contacts_blocks_image_text_image_position" DEFAULT 'left',
  	"image_min_width" numeric DEFAULT 25,
  	"size_mode" "enum_contacts_blocks_image_text_size_mode" DEFAULT 'original' NOT NULL,
  	"max_width" numeric,
  	"image_width" numeric NOT NULL,
  	"image_height" numeric NOT NULL,
  	"aspect_ratio" "enum_contacts_blocks_image_text_aspect_ratio" DEFAULT '4:3',
  	"width_percent" numeric DEFAULT 100,
  	"custom_ratio" varchar,
  	"fit" "enum_contacts_blocks_image_text_fit" DEFAULT 'crop',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_image_text_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"dot_style" "enum_contacts_blocks_timeline_items_dot_style" DEFAULT 'dark'
  );
  
  CREATE TABLE "contacts_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_calendar_view" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_selector" boolean DEFAULT true,
  	"show_fullscreen_button" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_icon_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_contacts_blocks_icon_block_icon" NOT NULL,
  	"style" "enum_contacts_blocks_icon_block_style" DEFAULT 'primary',
  	"shape" "enum_contacts_blocks_icon_block_shape" DEFAULT 'circle',
  	"size" "enum_contacts_blocks_icon_block_size" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_subjects_blocks_cta_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL,
  	"link_appearance" "enum_subjects_blocks_cta_links_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "subjects_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"accent_color" "enum_subjects_blocks_cta_accent_color" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_cta_locales" (
  	"heading" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_flex_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" numeric DEFAULT 50 NOT NULL,
  	"padding" "enum_subjects_blocks_flex_content_columns_padding" DEFAULT 'sm'
  );
  
  CREATE TABLE "subjects_blocks_flex_content_columns_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_flex_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_subjects_blocks_flex_content_style" DEFAULT 'none',
  	"padding" "enum_subjects_blocks_flex_content_padding" DEFAULT 'none',
  	"row_gap" "enum_subjects_blocks_flex_content_row_gap" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_flex_content_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form_id" integer NOT NULL,
  	"enable_intro" boolean,
  	"intro_content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_latest_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"card_style" "enum_subjects_blocks_latest_articles_card_style" DEFAULT 'secondary',
  	"button_style" "enum_subjects_blocks_latest_articles_button_style" DEFAULT 'outline',
  	"category_id" integer,
  	"limit" numeric DEFAULT 3,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_latest_articles_locales" (
  	"heading" varchar NOT NULL,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_stats_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_type" "enum_subjects_blocks_stats_block_items_icon_type" DEFAULT 'upload',
  	"icon_image_id" integer,
  	"icon" "enum_subjects_blocks_stats_block_items_icon"
  );
  
  CREATE TABLE "subjects_blocks_stats_block_items_locales" (
  	"value" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_stats_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_subjects_blocks_stats_block_style" DEFAULT 'secondary',
  	"width" "enum_subjects_blocks_stats_block_width" DEFAULT 'full',
  	"alignment" "enum_subjects_blocks_stats_block_alignment" DEFAULT 'spread',
  	"gap" "enum_subjects_blocks_stats_block_gap" DEFAULT 'sp-lg',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_stats_block_locales" (
  	"heading" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_subjects_blocks_quick_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"variant" "enum_subjects_blocks_quick_links_variant" DEFAULT 'image' NOT NULL,
  	"image_id" integer,
  	"style" "enum_subjects_blocks_quick_links_style" DEFAULT 'secondary',
  	"size" "enum_subjects_blocks_quick_links_size" DEFAULT 'original',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_quick_links_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_subjects_blocks_section_style" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_section_locales" (
  	"heading" varchar NOT NULL,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_subject_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_feature_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_subjects_blocks_feature_card_style" DEFAULT 'secondary',
  	"image_position" "enum_subjects_blocks_feature_card_image_position" DEFAULT 'left',
  	"image_id" integer NOT NULL,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum_subjects_blocks_feature_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"size" "enum_subjects_blocks_feature_card_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_feature_card_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_logo_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum_subjects_blocks_logo_grid_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "subjects_blocks_logo_grid_items_locales" (
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_subjects_blocks_logo_grid_columns" DEFAULT '8',
  	"grayscale" boolean DEFAULT true,
  	"show_descriptions" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_bar_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" numeric DEFAULT 100 NOT NULL,
  	"lightness" numeric DEFAULT 50 NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_bar_list_items_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_bar_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_testimonial_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_subjects_blocks_testimonial_items_source" DEFAULT 'external' NOT NULL,
  	"contact_id" integer,
  	"avatar_id" integer
  );
  
  CREATE TABLE "subjects_blocks_testimonial_items_locales" (
  	"name" varchar,
  	"subtitle" varchar,
  	"quote" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_testimonial" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_subjects_blocks_testimonial_style" DEFAULT 'secondary',
  	"columns" "enum_subjects_blocks_testimonial_columns" DEFAULT '1',
  	"size" "enum_subjects_blocks_testimonial_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_container" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_subjects_blocks_container_style" DEFAULT 'secondary',
  	"padding" "enum_subjects_blocks_container_padding" DEFAULT 'default',
  	"width" "enum_subjects_blocks_container_width" DEFAULT 'contained',
  	"rounded" boolean DEFAULT false,
  	"background_override" "enum_subjects_blocks_container_background_override" DEFAULT 'none',
  	"custom_background_color" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_container_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_notice_card_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"icon" "enum_subjects_blocks_notice_card_cards_icon",
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum_subjects_blocks_notice_card_cards_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "subjects_blocks_notice_card_cards_locales" (
  	"title" varchar NOT NULL,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_notice_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_subjects_blocks_notice_card_variant" DEFAULT 'dark',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_link_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_subjects_blocks_link_card_style" DEFAULT 'secondary',
  	"image_id" integer,
  	"icon" "enum_subjects_blocks_link_card_icon",
  	"link_type" "enum_subjects_blocks_link_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"size" "enum_subjects_blocks_link_card_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_link_card_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_icon_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_subjects_blocks_icon_card_style" DEFAULT 'secondary',
  	"icon" "enum_subjects_blocks_icon_card_icon" NOT NULL,
  	"size" "enum_subjects_blocks_icon_card_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_icon_card_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_event_list_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum_subjects_blocks_event_list_events_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "subjects_blocks_event_list_events_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_event_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_month_headings" boolean DEFAULT true,
  	"size" "enum_subjects_blocks_event_list_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_event_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_image_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"link_type" "enum_subjects_blocks_image_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"size" "enum_subjects_blocks_image_link_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_image_link_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_compact_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_subjects_blocks_compact_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"size" "enum_subjects_blocks_compact_card_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_compact_card_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"image_position" "enum_subjects_blocks_image_text_image_position" DEFAULT 'left',
  	"image_min_width" numeric DEFAULT 25,
  	"size_mode" "enum_subjects_blocks_image_text_size_mode" DEFAULT 'original' NOT NULL,
  	"max_width" numeric,
  	"image_width" numeric NOT NULL,
  	"image_height" numeric NOT NULL,
  	"aspect_ratio" "enum_subjects_blocks_image_text_aspect_ratio" DEFAULT '4:3',
  	"width_percent" numeric DEFAULT 100,
  	"custom_ratio" varchar,
  	"fit" "enum_subjects_blocks_image_text_fit" DEFAULT 'crop',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_image_text_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"dot_style" "enum_subjects_blocks_timeline_items_dot_style" DEFAULT 'dark'
  );
  
  CREATE TABLE "subjects_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_calendar_view" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_selector" boolean DEFAULT true,
  	"show_fullscreen_button" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_icon_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_subjects_blocks_icon_block_icon" NOT NULL,
  	"style" "enum_subjects_blocks_icon_block_style" DEFAULT 'primary',
  	"shape" "enum_subjects_blocks_icon_block_shape" DEFAULT 'circle',
  	"size" "enum_subjects_blocks_icon_block_size" DEFAULT 'default',
  	"block_name" varchar
  );
  
  ALTER TABLE "articles_blocks_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "articles_blocks_newsletter" CASCADE;
  DROP TABLE "articles_blocks_newsletter_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_newsletter" CASCADE;
  DROP TABLE "_articles_v_blocks_newsletter_locales" CASCADE;
  ALTER TABLE "contacts_rels" ADD COLUMN "calendars_id" integer;
  ALTER TABLE "subjects_rels" ADD COLUMN "calendars_id" integer;
  ALTER TABLE "articles_blocks_form_block" ADD CONSTRAINT "articles_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_form_block" ADD CONSTRAINT "articles_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_latest_articles" ADD CONSTRAINT "articles_blocks_latest_articles_category_id_article_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_latest_articles" ADD CONSTRAINT "articles_blocks_latest_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_latest_articles_locales" ADD CONSTRAINT "articles_blocks_latest_articles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_latest_articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_stats_block_items" ADD CONSTRAINT "articles_blocks_stats_block_items_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_stats_block_items" ADD CONSTRAINT "articles_blocks_stats_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_stats_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_stats_block_items_locales" ADD CONSTRAINT "articles_blocks_stats_block_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_stats_block_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_stats_block" ADD CONSTRAINT "articles_blocks_stats_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_stats_block_locales" ADD CONSTRAINT "articles_blocks_stats_block_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_stats_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_quick_links" ADD CONSTRAINT "articles_blocks_quick_links_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_quick_links" ADD CONSTRAINT "articles_blocks_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_quick_links_locales" ADD CONSTRAINT "articles_blocks_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_section" ADD CONSTRAINT "articles_blocks_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_section_locales" ADD CONSTRAINT "articles_blocks_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_compact_card" ADD CONSTRAINT "articles_blocks_compact_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_compact_card" ADD CONSTRAINT "articles_blocks_compact_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_compact_card_locales" ADD CONSTRAINT "articles_blocks_compact_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_compact_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_icon_block" ADD CONSTRAINT "articles_blocks_icon_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_form_block" ADD CONSTRAINT "_articles_v_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_form_block" ADD CONSTRAINT "_articles_v_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_latest_articles" ADD CONSTRAINT "_articles_v_blocks_latest_articles_category_id_article_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_latest_articles" ADD CONSTRAINT "_articles_v_blocks_latest_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_latest_articles_locales" ADD CONSTRAINT "_articles_v_blocks_latest_articles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_latest_articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_stats_block_items" ADD CONSTRAINT "_articles_v_blocks_stats_block_items_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_stats_block_items" ADD CONSTRAINT "_articles_v_blocks_stats_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_stats_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_stats_block_items_locales" ADD CONSTRAINT "_articles_v_blocks_stats_block_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_stats_block_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_stats_block" ADD CONSTRAINT "_articles_v_blocks_stats_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_stats_block_locales" ADD CONSTRAINT "_articles_v_blocks_stats_block_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_stats_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_quick_links" ADD CONSTRAINT "_articles_v_blocks_quick_links_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_quick_links" ADD CONSTRAINT "_articles_v_blocks_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_quick_links_locales" ADD CONSTRAINT "_articles_v_blocks_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_section" ADD CONSTRAINT "_articles_v_blocks_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_section_locales" ADD CONSTRAINT "_articles_v_blocks_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_compact_card" ADD CONSTRAINT "_articles_v_blocks_compact_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_compact_card" ADD CONSTRAINT "_articles_v_blocks_compact_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_compact_card_locales" ADD CONSTRAINT "_articles_v_blocks_compact_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_compact_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_icon_block" ADD CONSTRAINT "_articles_v_blocks_icon_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_cta_links" ADD CONSTRAINT "contacts_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_cta" ADD CONSTRAINT "contacts_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_cta_locales" ADD CONSTRAINT "contacts_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_flex_content_columns" ADD CONSTRAINT "contacts_blocks_flex_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_flex_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_flex_content_columns_locales" ADD CONSTRAINT "contacts_blocks_flex_content_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_flex_content_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_flex_content" ADD CONSTRAINT "contacts_blocks_flex_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_flex_content_locales" ADD CONSTRAINT "contacts_blocks_flex_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_flex_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_form_block" ADD CONSTRAINT "contacts_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_form_block" ADD CONSTRAINT "contacts_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_latest_articles" ADD CONSTRAINT "contacts_blocks_latest_articles_category_id_article_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_latest_articles" ADD CONSTRAINT "contacts_blocks_latest_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_latest_articles_locales" ADD CONSTRAINT "contacts_blocks_latest_articles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_latest_articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_stats_block_items" ADD CONSTRAINT "contacts_blocks_stats_block_items_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_stats_block_items" ADD CONSTRAINT "contacts_blocks_stats_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_stats_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_stats_block_items_locales" ADD CONSTRAINT "contacts_blocks_stats_block_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_stats_block_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_stats_block" ADD CONSTRAINT "contacts_blocks_stats_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_stats_block_locales" ADD CONSTRAINT "contacts_blocks_stats_block_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_stats_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_quick_links" ADD CONSTRAINT "contacts_blocks_quick_links_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_quick_links" ADD CONSTRAINT "contacts_blocks_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_quick_links_locales" ADD CONSTRAINT "contacts_blocks_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_section" ADD CONSTRAINT "contacts_blocks_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_section_locales" ADD CONSTRAINT "contacts_blocks_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_gallery_images" ADD CONSTRAINT "contacts_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_gallery_images" ADD CONSTRAINT "contacts_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_gallery" ADD CONSTRAINT "contacts_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_contact_reference" ADD CONSTRAINT "contacts_blocks_contact_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_feature_card" ADD CONSTRAINT "contacts_blocks_feature_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_feature_card" ADD CONSTRAINT "contacts_blocks_feature_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_feature_card_locales" ADD CONSTRAINT "contacts_blocks_feature_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_feature_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_logo_grid_items" ADD CONSTRAINT "contacts_blocks_logo_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_logo_grid_items" ADD CONSTRAINT "contacts_blocks_logo_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_logo_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_logo_grid_items_locales" ADD CONSTRAINT "contacts_blocks_logo_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_logo_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_logo_grid" ADD CONSTRAINT "contacts_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_bar_list_items" ADD CONSTRAINT "contacts_blocks_bar_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_bar_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_bar_list_items_locales" ADD CONSTRAINT "contacts_blocks_bar_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_bar_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_bar_list" ADD CONSTRAINT "contacts_blocks_bar_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_testimonial_items" ADD CONSTRAINT "contacts_blocks_testimonial_items_contact_id_contacts_id_fk" FOREIGN KEY ("contact_id") REFERENCES "public"."contacts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_testimonial_items" ADD CONSTRAINT "contacts_blocks_testimonial_items_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_testimonial_items" ADD CONSTRAINT "contacts_blocks_testimonial_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_testimonial"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_testimonial_items_locales" ADD CONSTRAINT "contacts_blocks_testimonial_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_testimonial_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_testimonial" ADD CONSTRAINT "contacts_blocks_testimonial_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_container" ADD CONSTRAINT "contacts_blocks_container_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_container_locales" ADD CONSTRAINT "contacts_blocks_container_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_container"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_notice_card_cards" ADD CONSTRAINT "contacts_blocks_notice_card_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_notice_card_cards" ADD CONSTRAINT "contacts_blocks_notice_card_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_notice_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_notice_card_cards_locales" ADD CONSTRAINT "contacts_blocks_notice_card_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_notice_card_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_notice_card" ADD CONSTRAINT "contacts_blocks_notice_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_link_card" ADD CONSTRAINT "contacts_blocks_link_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_link_card" ADD CONSTRAINT "contacts_blocks_link_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_link_card_locales" ADD CONSTRAINT "contacts_blocks_link_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_link_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_icon_card" ADD CONSTRAINT "contacts_blocks_icon_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_icon_card_locales" ADD CONSTRAINT "contacts_blocks_icon_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_icon_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_event_list_events" ADD CONSTRAINT "contacts_blocks_event_list_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_event_list_events_locales" ADD CONSTRAINT "contacts_blocks_event_list_events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_event_list" ADD CONSTRAINT "contacts_blocks_event_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_event_list_locales" ADD CONSTRAINT "contacts_blocks_event_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_image_link" ADD CONSTRAINT "contacts_blocks_image_link_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_image_link" ADD CONSTRAINT "contacts_blocks_image_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_image_link_locales" ADD CONSTRAINT "contacts_blocks_image_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_image_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_compact_card" ADD CONSTRAINT "contacts_blocks_compact_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_compact_card" ADD CONSTRAINT "contacts_blocks_compact_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_compact_card_locales" ADD CONSTRAINT "contacts_blocks_compact_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_compact_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_image_text" ADD CONSTRAINT "contacts_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_image_text" ADD CONSTRAINT "contacts_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_image_text_locales" ADD CONSTRAINT "contacts_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_timeline_items" ADD CONSTRAINT "contacts_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_timeline" ADD CONSTRAINT "contacts_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_calendar_view" ADD CONSTRAINT "contacts_blocks_calendar_view_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_icon_block" ADD CONSTRAINT "contacts_blocks_icon_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_cta_links" ADD CONSTRAINT "subjects_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_cta" ADD CONSTRAINT "subjects_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_cta_locales" ADD CONSTRAINT "subjects_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_flex_content_columns" ADD CONSTRAINT "subjects_blocks_flex_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_flex_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_flex_content_columns_locales" ADD CONSTRAINT "subjects_blocks_flex_content_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_flex_content_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_flex_content" ADD CONSTRAINT "subjects_blocks_flex_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_flex_content_locales" ADD CONSTRAINT "subjects_blocks_flex_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_flex_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_form_block" ADD CONSTRAINT "subjects_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_form_block" ADD CONSTRAINT "subjects_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_latest_articles" ADD CONSTRAINT "subjects_blocks_latest_articles_category_id_article_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_latest_articles" ADD CONSTRAINT "subjects_blocks_latest_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_latest_articles_locales" ADD CONSTRAINT "subjects_blocks_latest_articles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_latest_articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_stats_block_items" ADD CONSTRAINT "subjects_blocks_stats_block_items_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_stats_block_items" ADD CONSTRAINT "subjects_blocks_stats_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_stats_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_stats_block_items_locales" ADD CONSTRAINT "subjects_blocks_stats_block_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_stats_block_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_stats_block" ADD CONSTRAINT "subjects_blocks_stats_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_stats_block_locales" ADD CONSTRAINT "subjects_blocks_stats_block_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_stats_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_quick_links" ADD CONSTRAINT "subjects_blocks_quick_links_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_quick_links" ADD CONSTRAINT "subjects_blocks_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_quick_links_locales" ADD CONSTRAINT "subjects_blocks_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_section" ADD CONSTRAINT "subjects_blocks_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_section_locales" ADD CONSTRAINT "subjects_blocks_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_subject_reference" ADD CONSTRAINT "subjects_blocks_subject_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_feature_card" ADD CONSTRAINT "subjects_blocks_feature_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_feature_card" ADD CONSTRAINT "subjects_blocks_feature_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_feature_card_locales" ADD CONSTRAINT "subjects_blocks_feature_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_feature_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_logo_grid_items" ADD CONSTRAINT "subjects_blocks_logo_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_logo_grid_items" ADD CONSTRAINT "subjects_blocks_logo_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_logo_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_logo_grid_items_locales" ADD CONSTRAINT "subjects_blocks_logo_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_logo_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_logo_grid" ADD CONSTRAINT "subjects_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_bar_list_items" ADD CONSTRAINT "subjects_blocks_bar_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_bar_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_bar_list_items_locales" ADD CONSTRAINT "subjects_blocks_bar_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_bar_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_bar_list" ADD CONSTRAINT "subjects_blocks_bar_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_testimonial_items" ADD CONSTRAINT "subjects_blocks_testimonial_items_contact_id_contacts_id_fk" FOREIGN KEY ("contact_id") REFERENCES "public"."contacts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_testimonial_items" ADD CONSTRAINT "subjects_blocks_testimonial_items_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_testimonial_items" ADD CONSTRAINT "subjects_blocks_testimonial_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_testimonial"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_testimonial_items_locales" ADD CONSTRAINT "subjects_blocks_testimonial_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_testimonial_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_testimonial" ADD CONSTRAINT "subjects_blocks_testimonial_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_container" ADD CONSTRAINT "subjects_blocks_container_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_container_locales" ADD CONSTRAINT "subjects_blocks_container_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_container"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_notice_card_cards" ADD CONSTRAINT "subjects_blocks_notice_card_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_notice_card_cards" ADD CONSTRAINT "subjects_blocks_notice_card_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_notice_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_notice_card_cards_locales" ADD CONSTRAINT "subjects_blocks_notice_card_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_notice_card_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_notice_card" ADD CONSTRAINT "subjects_blocks_notice_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_link_card" ADD CONSTRAINT "subjects_blocks_link_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_link_card" ADD CONSTRAINT "subjects_blocks_link_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_link_card_locales" ADD CONSTRAINT "subjects_blocks_link_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_link_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_icon_card" ADD CONSTRAINT "subjects_blocks_icon_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_icon_card_locales" ADD CONSTRAINT "subjects_blocks_icon_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_icon_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_event_list_events" ADD CONSTRAINT "subjects_blocks_event_list_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_event_list_events_locales" ADD CONSTRAINT "subjects_blocks_event_list_events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_event_list" ADD CONSTRAINT "subjects_blocks_event_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_event_list_locales" ADD CONSTRAINT "subjects_blocks_event_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_image_link" ADD CONSTRAINT "subjects_blocks_image_link_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_image_link" ADD CONSTRAINT "subjects_blocks_image_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_image_link_locales" ADD CONSTRAINT "subjects_blocks_image_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_image_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_compact_card" ADD CONSTRAINT "subjects_blocks_compact_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_compact_card" ADD CONSTRAINT "subjects_blocks_compact_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_compact_card_locales" ADD CONSTRAINT "subjects_blocks_compact_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_compact_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_image_text" ADD CONSTRAINT "subjects_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_image_text" ADD CONSTRAINT "subjects_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_image_text_locales" ADD CONSTRAINT "subjects_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_timeline_items" ADD CONSTRAINT "subjects_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_timeline" ADD CONSTRAINT "subjects_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_calendar_view" ADD CONSTRAINT "subjects_blocks_calendar_view_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_icon_block" ADD CONSTRAINT "subjects_blocks_icon_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "articles_blocks_form_block_order_idx" ON "articles_blocks_form_block" USING btree ("_order");
  CREATE INDEX "articles_blocks_form_block_parent_id_idx" ON "articles_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_form_block_path_idx" ON "articles_blocks_form_block" USING btree ("_path");
  CREATE INDEX "articles_blocks_form_block_form_idx" ON "articles_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "articles_blocks_latest_articles_order_idx" ON "articles_blocks_latest_articles" USING btree ("_order");
  CREATE INDEX "articles_blocks_latest_articles_parent_id_idx" ON "articles_blocks_latest_articles" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_latest_articles_path_idx" ON "articles_blocks_latest_articles" USING btree ("_path");
  CREATE INDEX "articles_blocks_latest_articles_category_idx" ON "articles_blocks_latest_articles" USING btree ("category_id");
  CREATE UNIQUE INDEX "articles_blocks_latest_articles_locales_locale_parent_id_uni" ON "articles_blocks_latest_articles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_stats_block_items_order_idx" ON "articles_blocks_stats_block_items" USING btree ("_order");
  CREATE INDEX "articles_blocks_stats_block_items_parent_id_idx" ON "articles_blocks_stats_block_items" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_stats_block_items_icon_image_idx" ON "articles_blocks_stats_block_items" USING btree ("icon_image_id");
  CREATE UNIQUE INDEX "articles_blocks_stats_block_items_locales_locale_parent_id_u" ON "articles_blocks_stats_block_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_stats_block_order_idx" ON "articles_blocks_stats_block" USING btree ("_order");
  CREATE INDEX "articles_blocks_stats_block_parent_id_idx" ON "articles_blocks_stats_block" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_stats_block_path_idx" ON "articles_blocks_stats_block" USING btree ("_path");
  CREATE UNIQUE INDEX "articles_blocks_stats_block_locales_locale_parent_id_unique" ON "articles_blocks_stats_block_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_quick_links_order_idx" ON "articles_blocks_quick_links" USING btree ("_order");
  CREATE INDEX "articles_blocks_quick_links_parent_id_idx" ON "articles_blocks_quick_links" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_quick_links_path_idx" ON "articles_blocks_quick_links" USING btree ("_path");
  CREATE INDEX "articles_blocks_quick_links_image_idx" ON "articles_blocks_quick_links" USING btree ("image_id");
  CREATE UNIQUE INDEX "articles_blocks_quick_links_locales_locale_parent_id_unique" ON "articles_blocks_quick_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_section_order_idx" ON "articles_blocks_section" USING btree ("_order");
  CREATE INDEX "articles_blocks_section_parent_id_idx" ON "articles_blocks_section" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_section_path_idx" ON "articles_blocks_section" USING btree ("_path");
  CREATE UNIQUE INDEX "articles_blocks_section_locales_locale_parent_id_unique" ON "articles_blocks_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_compact_card_order_idx" ON "articles_blocks_compact_card" USING btree ("_order");
  CREATE INDEX "articles_blocks_compact_card_parent_id_idx" ON "articles_blocks_compact_card" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_compact_card_path_idx" ON "articles_blocks_compact_card" USING btree ("_path");
  CREATE INDEX "articles_blocks_compact_card_image_idx" ON "articles_blocks_compact_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "articles_blocks_compact_card_locales_locale_parent_id_unique" ON "articles_blocks_compact_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_icon_block_order_idx" ON "articles_blocks_icon_block" USING btree ("_order");
  CREATE INDEX "articles_blocks_icon_block_parent_id_idx" ON "articles_blocks_icon_block" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_icon_block_path_idx" ON "articles_blocks_icon_block" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_form_block_order_idx" ON "_articles_v_blocks_form_block" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_form_block_parent_id_idx" ON "_articles_v_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_form_block_path_idx" ON "_articles_v_blocks_form_block" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_form_block_form_idx" ON "_articles_v_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "_articles_v_blocks_latest_articles_order_idx" ON "_articles_v_blocks_latest_articles" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_latest_articles_parent_id_idx" ON "_articles_v_blocks_latest_articles" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_latest_articles_path_idx" ON "_articles_v_blocks_latest_articles" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_latest_articles_category_idx" ON "_articles_v_blocks_latest_articles" USING btree ("category_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_latest_articles_locales_locale_parent_id_" ON "_articles_v_blocks_latest_articles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_stats_block_items_order_idx" ON "_articles_v_blocks_stats_block_items" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_stats_block_items_parent_id_idx" ON "_articles_v_blocks_stats_block_items" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_stats_block_items_icon_image_idx" ON "_articles_v_blocks_stats_block_items" USING btree ("icon_image_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_stats_block_items_locales_locale_parent_i" ON "_articles_v_blocks_stats_block_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_stats_block_order_idx" ON "_articles_v_blocks_stats_block" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_stats_block_parent_id_idx" ON "_articles_v_blocks_stats_block" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_stats_block_path_idx" ON "_articles_v_blocks_stats_block" USING btree ("_path");
  CREATE UNIQUE INDEX "_articles_v_blocks_stats_block_locales_locale_parent_id_uniq" ON "_articles_v_blocks_stats_block_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_quick_links_order_idx" ON "_articles_v_blocks_quick_links" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_quick_links_parent_id_idx" ON "_articles_v_blocks_quick_links" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_quick_links_path_idx" ON "_articles_v_blocks_quick_links" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_quick_links_image_idx" ON "_articles_v_blocks_quick_links" USING btree ("image_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_quick_links_locales_locale_parent_id_uniq" ON "_articles_v_blocks_quick_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_section_order_idx" ON "_articles_v_blocks_section" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_section_parent_id_idx" ON "_articles_v_blocks_section" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_section_path_idx" ON "_articles_v_blocks_section" USING btree ("_path");
  CREATE UNIQUE INDEX "_articles_v_blocks_section_locales_locale_parent_id_unique" ON "_articles_v_blocks_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_compact_card_order_idx" ON "_articles_v_blocks_compact_card" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_compact_card_parent_id_idx" ON "_articles_v_blocks_compact_card" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_compact_card_path_idx" ON "_articles_v_blocks_compact_card" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_compact_card_image_idx" ON "_articles_v_blocks_compact_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_compact_card_locales_locale_parent_id_uni" ON "_articles_v_blocks_compact_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_icon_block_order_idx" ON "_articles_v_blocks_icon_block" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_icon_block_parent_id_idx" ON "_articles_v_blocks_icon_block" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_icon_block_path_idx" ON "_articles_v_blocks_icon_block" USING btree ("_path");
  CREATE INDEX "contacts_blocks_cta_links_order_idx" ON "contacts_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "contacts_blocks_cta_links_parent_id_idx" ON "contacts_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_cta_order_idx" ON "contacts_blocks_cta" USING btree ("_order");
  CREATE INDEX "contacts_blocks_cta_parent_id_idx" ON "contacts_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_cta_path_idx" ON "contacts_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "contacts_blocks_cta_locales_locale_parent_id_unique" ON "contacts_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_flex_content_columns_order_idx" ON "contacts_blocks_flex_content_columns" USING btree ("_order");
  CREATE INDEX "contacts_blocks_flex_content_columns_parent_id_idx" ON "contacts_blocks_flex_content_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contacts_blocks_flex_content_columns_locales_locale_parent_i" ON "contacts_blocks_flex_content_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_flex_content_order_idx" ON "contacts_blocks_flex_content" USING btree ("_order");
  CREATE INDEX "contacts_blocks_flex_content_parent_id_idx" ON "contacts_blocks_flex_content" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_flex_content_path_idx" ON "contacts_blocks_flex_content" USING btree ("_path");
  CREATE UNIQUE INDEX "contacts_blocks_flex_content_locales_locale_parent_id_unique" ON "contacts_blocks_flex_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_form_block_order_idx" ON "contacts_blocks_form_block" USING btree ("_order");
  CREATE INDEX "contacts_blocks_form_block_parent_id_idx" ON "contacts_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_form_block_path_idx" ON "contacts_blocks_form_block" USING btree ("_path");
  CREATE INDEX "contacts_blocks_form_block_form_idx" ON "contacts_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "contacts_blocks_latest_articles_order_idx" ON "contacts_blocks_latest_articles" USING btree ("_order");
  CREATE INDEX "contacts_blocks_latest_articles_parent_id_idx" ON "contacts_blocks_latest_articles" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_latest_articles_path_idx" ON "contacts_blocks_latest_articles" USING btree ("_path");
  CREATE INDEX "contacts_blocks_latest_articles_category_idx" ON "contacts_blocks_latest_articles" USING btree ("category_id");
  CREATE UNIQUE INDEX "contacts_blocks_latest_articles_locales_locale_parent_id_uni" ON "contacts_blocks_latest_articles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_stats_block_items_order_idx" ON "contacts_blocks_stats_block_items" USING btree ("_order");
  CREATE INDEX "contacts_blocks_stats_block_items_parent_id_idx" ON "contacts_blocks_stats_block_items" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_stats_block_items_icon_image_idx" ON "contacts_blocks_stats_block_items" USING btree ("icon_image_id");
  CREATE UNIQUE INDEX "contacts_blocks_stats_block_items_locales_locale_parent_id_u" ON "contacts_blocks_stats_block_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_stats_block_order_idx" ON "contacts_blocks_stats_block" USING btree ("_order");
  CREATE INDEX "contacts_blocks_stats_block_parent_id_idx" ON "contacts_blocks_stats_block" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_stats_block_path_idx" ON "contacts_blocks_stats_block" USING btree ("_path");
  CREATE UNIQUE INDEX "contacts_blocks_stats_block_locales_locale_parent_id_unique" ON "contacts_blocks_stats_block_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_quick_links_order_idx" ON "contacts_blocks_quick_links" USING btree ("_order");
  CREATE INDEX "contacts_blocks_quick_links_parent_id_idx" ON "contacts_blocks_quick_links" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_quick_links_path_idx" ON "contacts_blocks_quick_links" USING btree ("_path");
  CREATE INDEX "contacts_blocks_quick_links_image_idx" ON "contacts_blocks_quick_links" USING btree ("image_id");
  CREATE UNIQUE INDEX "contacts_blocks_quick_links_locales_locale_parent_id_unique" ON "contacts_blocks_quick_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_section_order_idx" ON "contacts_blocks_section" USING btree ("_order");
  CREATE INDEX "contacts_blocks_section_parent_id_idx" ON "contacts_blocks_section" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_section_path_idx" ON "contacts_blocks_section" USING btree ("_path");
  CREATE UNIQUE INDEX "contacts_blocks_section_locales_locale_parent_id_unique" ON "contacts_blocks_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_gallery_images_order_idx" ON "contacts_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "contacts_blocks_gallery_images_parent_id_idx" ON "contacts_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_gallery_images_image_idx" ON "contacts_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "contacts_blocks_gallery_order_idx" ON "contacts_blocks_gallery" USING btree ("_order");
  CREATE INDEX "contacts_blocks_gallery_parent_id_idx" ON "contacts_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_gallery_path_idx" ON "contacts_blocks_gallery" USING btree ("_path");
  CREATE INDEX "contacts_blocks_contact_reference_order_idx" ON "contacts_blocks_contact_reference" USING btree ("_order");
  CREATE INDEX "contacts_blocks_contact_reference_parent_id_idx" ON "contacts_blocks_contact_reference" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_contact_reference_path_idx" ON "contacts_blocks_contact_reference" USING btree ("_path");
  CREATE INDEX "contacts_blocks_feature_card_order_idx" ON "contacts_blocks_feature_card" USING btree ("_order");
  CREATE INDEX "contacts_blocks_feature_card_parent_id_idx" ON "contacts_blocks_feature_card" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_feature_card_path_idx" ON "contacts_blocks_feature_card" USING btree ("_path");
  CREATE INDEX "contacts_blocks_feature_card_image_idx" ON "contacts_blocks_feature_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "contacts_blocks_feature_card_locales_locale_parent_id_unique" ON "contacts_blocks_feature_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_logo_grid_items_order_idx" ON "contacts_blocks_logo_grid_items" USING btree ("_order");
  CREATE INDEX "contacts_blocks_logo_grid_items_parent_id_idx" ON "contacts_blocks_logo_grid_items" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_logo_grid_items_image_idx" ON "contacts_blocks_logo_grid_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "contacts_blocks_logo_grid_items_locales_locale_parent_id_uni" ON "contacts_blocks_logo_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_logo_grid_order_idx" ON "contacts_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "contacts_blocks_logo_grid_parent_id_idx" ON "contacts_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_logo_grid_path_idx" ON "contacts_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "contacts_blocks_bar_list_items_order_idx" ON "contacts_blocks_bar_list_items" USING btree ("_order");
  CREATE INDEX "contacts_blocks_bar_list_items_parent_id_idx" ON "contacts_blocks_bar_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contacts_blocks_bar_list_items_locales_locale_parent_id_uniq" ON "contacts_blocks_bar_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_bar_list_order_idx" ON "contacts_blocks_bar_list" USING btree ("_order");
  CREATE INDEX "contacts_blocks_bar_list_parent_id_idx" ON "contacts_blocks_bar_list" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_bar_list_path_idx" ON "contacts_blocks_bar_list" USING btree ("_path");
  CREATE INDEX "contacts_blocks_testimonial_items_order_idx" ON "contacts_blocks_testimonial_items" USING btree ("_order");
  CREATE INDEX "contacts_blocks_testimonial_items_parent_id_idx" ON "contacts_blocks_testimonial_items" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_testimonial_items_contact_idx" ON "contacts_blocks_testimonial_items" USING btree ("contact_id");
  CREATE INDEX "contacts_blocks_testimonial_items_avatar_idx" ON "contacts_blocks_testimonial_items" USING btree ("avatar_id");
  CREATE UNIQUE INDEX "contacts_blocks_testimonial_items_locales_locale_parent_id_u" ON "contacts_blocks_testimonial_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_testimonial_order_idx" ON "contacts_blocks_testimonial" USING btree ("_order");
  CREATE INDEX "contacts_blocks_testimonial_parent_id_idx" ON "contacts_blocks_testimonial" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_testimonial_path_idx" ON "contacts_blocks_testimonial" USING btree ("_path");
  CREATE INDEX "contacts_blocks_container_order_idx" ON "contacts_blocks_container" USING btree ("_order");
  CREATE INDEX "contacts_blocks_container_parent_id_idx" ON "contacts_blocks_container" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_container_path_idx" ON "contacts_blocks_container" USING btree ("_path");
  CREATE UNIQUE INDEX "contacts_blocks_container_locales_locale_parent_id_unique" ON "contacts_blocks_container_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_notice_card_cards_order_idx" ON "contacts_blocks_notice_card_cards" USING btree ("_order");
  CREATE INDEX "contacts_blocks_notice_card_cards_parent_id_idx" ON "contacts_blocks_notice_card_cards" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_notice_card_cards_image_idx" ON "contacts_blocks_notice_card_cards" USING btree ("image_id");
  CREATE UNIQUE INDEX "contacts_blocks_notice_card_cards_locales_locale_parent_id_u" ON "contacts_blocks_notice_card_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_notice_card_order_idx" ON "contacts_blocks_notice_card" USING btree ("_order");
  CREATE INDEX "contacts_blocks_notice_card_parent_id_idx" ON "contacts_blocks_notice_card" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_notice_card_path_idx" ON "contacts_blocks_notice_card" USING btree ("_path");
  CREATE INDEX "contacts_blocks_link_card_order_idx" ON "contacts_blocks_link_card" USING btree ("_order");
  CREATE INDEX "contacts_blocks_link_card_parent_id_idx" ON "contacts_blocks_link_card" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_link_card_path_idx" ON "contacts_blocks_link_card" USING btree ("_path");
  CREATE INDEX "contacts_blocks_link_card_image_idx" ON "contacts_blocks_link_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "contacts_blocks_link_card_locales_locale_parent_id_unique" ON "contacts_blocks_link_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_icon_card_order_idx" ON "contacts_blocks_icon_card" USING btree ("_order");
  CREATE INDEX "contacts_blocks_icon_card_parent_id_idx" ON "contacts_blocks_icon_card" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_icon_card_path_idx" ON "contacts_blocks_icon_card" USING btree ("_path");
  CREATE UNIQUE INDEX "contacts_blocks_icon_card_locales_locale_parent_id_unique" ON "contacts_blocks_icon_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_event_list_events_order_idx" ON "contacts_blocks_event_list_events" USING btree ("_order");
  CREATE INDEX "contacts_blocks_event_list_events_parent_id_idx" ON "contacts_blocks_event_list_events" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contacts_blocks_event_list_events_locales_locale_parent_id_u" ON "contacts_blocks_event_list_events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_event_list_order_idx" ON "contacts_blocks_event_list" USING btree ("_order");
  CREATE INDEX "contacts_blocks_event_list_parent_id_idx" ON "contacts_blocks_event_list" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_event_list_path_idx" ON "contacts_blocks_event_list" USING btree ("_path");
  CREATE UNIQUE INDEX "contacts_blocks_event_list_locales_locale_parent_id_unique" ON "contacts_blocks_event_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_image_link_order_idx" ON "contacts_blocks_image_link" USING btree ("_order");
  CREATE INDEX "contacts_blocks_image_link_parent_id_idx" ON "contacts_blocks_image_link" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_image_link_path_idx" ON "contacts_blocks_image_link" USING btree ("_path");
  CREATE INDEX "contacts_blocks_image_link_image_idx" ON "contacts_blocks_image_link" USING btree ("image_id");
  CREATE UNIQUE INDEX "contacts_blocks_image_link_locales_locale_parent_id_unique" ON "contacts_blocks_image_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_compact_card_order_idx" ON "contacts_blocks_compact_card" USING btree ("_order");
  CREATE INDEX "contacts_blocks_compact_card_parent_id_idx" ON "contacts_blocks_compact_card" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_compact_card_path_idx" ON "contacts_blocks_compact_card" USING btree ("_path");
  CREATE INDEX "contacts_blocks_compact_card_image_idx" ON "contacts_blocks_compact_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "contacts_blocks_compact_card_locales_locale_parent_id_unique" ON "contacts_blocks_compact_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_image_text_order_idx" ON "contacts_blocks_image_text" USING btree ("_order");
  CREATE INDEX "contacts_blocks_image_text_parent_id_idx" ON "contacts_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_image_text_path_idx" ON "contacts_blocks_image_text" USING btree ("_path");
  CREATE INDEX "contacts_blocks_image_text_image_idx" ON "contacts_blocks_image_text" USING btree ("image_id");
  CREATE UNIQUE INDEX "contacts_blocks_image_text_locales_locale_parent_id_unique" ON "contacts_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_timeline_items_order_idx" ON "contacts_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "contacts_blocks_timeline_items_parent_id_idx" ON "contacts_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_timeline_order_idx" ON "contacts_blocks_timeline" USING btree ("_order");
  CREATE INDEX "contacts_blocks_timeline_parent_id_idx" ON "contacts_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_timeline_path_idx" ON "contacts_blocks_timeline" USING btree ("_path");
  CREATE INDEX "contacts_blocks_calendar_view_order_idx" ON "contacts_blocks_calendar_view" USING btree ("_order");
  CREATE INDEX "contacts_blocks_calendar_view_parent_id_idx" ON "contacts_blocks_calendar_view" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_calendar_view_path_idx" ON "contacts_blocks_calendar_view" USING btree ("_path");
  CREATE INDEX "contacts_blocks_icon_block_order_idx" ON "contacts_blocks_icon_block" USING btree ("_order");
  CREATE INDEX "contacts_blocks_icon_block_parent_id_idx" ON "contacts_blocks_icon_block" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_icon_block_path_idx" ON "contacts_blocks_icon_block" USING btree ("_path");
  CREATE INDEX "subjects_blocks_cta_links_order_idx" ON "subjects_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "subjects_blocks_cta_links_parent_id_idx" ON "subjects_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_cta_order_idx" ON "subjects_blocks_cta" USING btree ("_order");
  CREATE INDEX "subjects_blocks_cta_parent_id_idx" ON "subjects_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_cta_path_idx" ON "subjects_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "subjects_blocks_cta_locales_locale_parent_id_unique" ON "subjects_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_flex_content_columns_order_idx" ON "subjects_blocks_flex_content_columns" USING btree ("_order");
  CREATE INDEX "subjects_blocks_flex_content_columns_parent_id_idx" ON "subjects_blocks_flex_content_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "subjects_blocks_flex_content_columns_locales_locale_parent_i" ON "subjects_blocks_flex_content_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_flex_content_order_idx" ON "subjects_blocks_flex_content" USING btree ("_order");
  CREATE INDEX "subjects_blocks_flex_content_parent_id_idx" ON "subjects_blocks_flex_content" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_flex_content_path_idx" ON "subjects_blocks_flex_content" USING btree ("_path");
  CREATE UNIQUE INDEX "subjects_blocks_flex_content_locales_locale_parent_id_unique" ON "subjects_blocks_flex_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_form_block_order_idx" ON "subjects_blocks_form_block" USING btree ("_order");
  CREATE INDEX "subjects_blocks_form_block_parent_id_idx" ON "subjects_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_form_block_path_idx" ON "subjects_blocks_form_block" USING btree ("_path");
  CREATE INDEX "subjects_blocks_form_block_form_idx" ON "subjects_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "subjects_blocks_latest_articles_order_idx" ON "subjects_blocks_latest_articles" USING btree ("_order");
  CREATE INDEX "subjects_blocks_latest_articles_parent_id_idx" ON "subjects_blocks_latest_articles" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_latest_articles_path_idx" ON "subjects_blocks_latest_articles" USING btree ("_path");
  CREATE INDEX "subjects_blocks_latest_articles_category_idx" ON "subjects_blocks_latest_articles" USING btree ("category_id");
  CREATE UNIQUE INDEX "subjects_blocks_latest_articles_locales_locale_parent_id_uni" ON "subjects_blocks_latest_articles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_stats_block_items_order_idx" ON "subjects_blocks_stats_block_items" USING btree ("_order");
  CREATE INDEX "subjects_blocks_stats_block_items_parent_id_idx" ON "subjects_blocks_stats_block_items" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_stats_block_items_icon_image_idx" ON "subjects_blocks_stats_block_items" USING btree ("icon_image_id");
  CREATE UNIQUE INDEX "subjects_blocks_stats_block_items_locales_locale_parent_id_u" ON "subjects_blocks_stats_block_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_stats_block_order_idx" ON "subjects_blocks_stats_block" USING btree ("_order");
  CREATE INDEX "subjects_blocks_stats_block_parent_id_idx" ON "subjects_blocks_stats_block" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_stats_block_path_idx" ON "subjects_blocks_stats_block" USING btree ("_path");
  CREATE UNIQUE INDEX "subjects_blocks_stats_block_locales_locale_parent_id_unique" ON "subjects_blocks_stats_block_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_quick_links_order_idx" ON "subjects_blocks_quick_links" USING btree ("_order");
  CREATE INDEX "subjects_blocks_quick_links_parent_id_idx" ON "subjects_blocks_quick_links" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_quick_links_path_idx" ON "subjects_blocks_quick_links" USING btree ("_path");
  CREATE INDEX "subjects_blocks_quick_links_image_idx" ON "subjects_blocks_quick_links" USING btree ("image_id");
  CREATE UNIQUE INDEX "subjects_blocks_quick_links_locales_locale_parent_id_unique" ON "subjects_blocks_quick_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_section_order_idx" ON "subjects_blocks_section" USING btree ("_order");
  CREATE INDEX "subjects_blocks_section_parent_id_idx" ON "subjects_blocks_section" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_section_path_idx" ON "subjects_blocks_section" USING btree ("_path");
  CREATE UNIQUE INDEX "subjects_blocks_section_locales_locale_parent_id_unique" ON "subjects_blocks_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_subject_reference_order_idx" ON "subjects_blocks_subject_reference" USING btree ("_order");
  CREATE INDEX "subjects_blocks_subject_reference_parent_id_idx" ON "subjects_blocks_subject_reference" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_subject_reference_path_idx" ON "subjects_blocks_subject_reference" USING btree ("_path");
  CREATE INDEX "subjects_blocks_feature_card_order_idx" ON "subjects_blocks_feature_card" USING btree ("_order");
  CREATE INDEX "subjects_blocks_feature_card_parent_id_idx" ON "subjects_blocks_feature_card" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_feature_card_path_idx" ON "subjects_blocks_feature_card" USING btree ("_path");
  CREATE INDEX "subjects_blocks_feature_card_image_idx" ON "subjects_blocks_feature_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "subjects_blocks_feature_card_locales_locale_parent_id_unique" ON "subjects_blocks_feature_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_logo_grid_items_order_idx" ON "subjects_blocks_logo_grid_items" USING btree ("_order");
  CREATE INDEX "subjects_blocks_logo_grid_items_parent_id_idx" ON "subjects_blocks_logo_grid_items" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_logo_grid_items_image_idx" ON "subjects_blocks_logo_grid_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "subjects_blocks_logo_grid_items_locales_locale_parent_id_uni" ON "subjects_blocks_logo_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_logo_grid_order_idx" ON "subjects_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "subjects_blocks_logo_grid_parent_id_idx" ON "subjects_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_logo_grid_path_idx" ON "subjects_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "subjects_blocks_bar_list_items_order_idx" ON "subjects_blocks_bar_list_items" USING btree ("_order");
  CREATE INDEX "subjects_blocks_bar_list_items_parent_id_idx" ON "subjects_blocks_bar_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "subjects_blocks_bar_list_items_locales_locale_parent_id_uniq" ON "subjects_blocks_bar_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_bar_list_order_idx" ON "subjects_blocks_bar_list" USING btree ("_order");
  CREATE INDEX "subjects_blocks_bar_list_parent_id_idx" ON "subjects_blocks_bar_list" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_bar_list_path_idx" ON "subjects_blocks_bar_list" USING btree ("_path");
  CREATE INDEX "subjects_blocks_testimonial_items_order_idx" ON "subjects_blocks_testimonial_items" USING btree ("_order");
  CREATE INDEX "subjects_blocks_testimonial_items_parent_id_idx" ON "subjects_blocks_testimonial_items" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_testimonial_items_contact_idx" ON "subjects_blocks_testimonial_items" USING btree ("contact_id");
  CREATE INDEX "subjects_blocks_testimonial_items_avatar_idx" ON "subjects_blocks_testimonial_items" USING btree ("avatar_id");
  CREATE UNIQUE INDEX "subjects_blocks_testimonial_items_locales_locale_parent_id_u" ON "subjects_blocks_testimonial_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_testimonial_order_idx" ON "subjects_blocks_testimonial" USING btree ("_order");
  CREATE INDEX "subjects_blocks_testimonial_parent_id_idx" ON "subjects_blocks_testimonial" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_testimonial_path_idx" ON "subjects_blocks_testimonial" USING btree ("_path");
  CREATE INDEX "subjects_blocks_container_order_idx" ON "subjects_blocks_container" USING btree ("_order");
  CREATE INDEX "subjects_blocks_container_parent_id_idx" ON "subjects_blocks_container" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_container_path_idx" ON "subjects_blocks_container" USING btree ("_path");
  CREATE UNIQUE INDEX "subjects_blocks_container_locales_locale_parent_id_unique" ON "subjects_blocks_container_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_notice_card_cards_order_idx" ON "subjects_blocks_notice_card_cards" USING btree ("_order");
  CREATE INDEX "subjects_blocks_notice_card_cards_parent_id_idx" ON "subjects_blocks_notice_card_cards" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_notice_card_cards_image_idx" ON "subjects_blocks_notice_card_cards" USING btree ("image_id");
  CREATE UNIQUE INDEX "subjects_blocks_notice_card_cards_locales_locale_parent_id_u" ON "subjects_blocks_notice_card_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_notice_card_order_idx" ON "subjects_blocks_notice_card" USING btree ("_order");
  CREATE INDEX "subjects_blocks_notice_card_parent_id_idx" ON "subjects_blocks_notice_card" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_notice_card_path_idx" ON "subjects_blocks_notice_card" USING btree ("_path");
  CREATE INDEX "subjects_blocks_link_card_order_idx" ON "subjects_blocks_link_card" USING btree ("_order");
  CREATE INDEX "subjects_blocks_link_card_parent_id_idx" ON "subjects_blocks_link_card" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_link_card_path_idx" ON "subjects_blocks_link_card" USING btree ("_path");
  CREATE INDEX "subjects_blocks_link_card_image_idx" ON "subjects_blocks_link_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "subjects_blocks_link_card_locales_locale_parent_id_unique" ON "subjects_blocks_link_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_icon_card_order_idx" ON "subjects_blocks_icon_card" USING btree ("_order");
  CREATE INDEX "subjects_blocks_icon_card_parent_id_idx" ON "subjects_blocks_icon_card" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_icon_card_path_idx" ON "subjects_blocks_icon_card" USING btree ("_path");
  CREATE UNIQUE INDEX "subjects_blocks_icon_card_locales_locale_parent_id_unique" ON "subjects_blocks_icon_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_event_list_events_order_idx" ON "subjects_blocks_event_list_events" USING btree ("_order");
  CREATE INDEX "subjects_blocks_event_list_events_parent_id_idx" ON "subjects_blocks_event_list_events" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "subjects_blocks_event_list_events_locales_locale_parent_id_u" ON "subjects_blocks_event_list_events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_event_list_order_idx" ON "subjects_blocks_event_list" USING btree ("_order");
  CREATE INDEX "subjects_blocks_event_list_parent_id_idx" ON "subjects_blocks_event_list" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_event_list_path_idx" ON "subjects_blocks_event_list" USING btree ("_path");
  CREATE UNIQUE INDEX "subjects_blocks_event_list_locales_locale_parent_id_unique" ON "subjects_blocks_event_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_image_link_order_idx" ON "subjects_blocks_image_link" USING btree ("_order");
  CREATE INDEX "subjects_blocks_image_link_parent_id_idx" ON "subjects_blocks_image_link" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_image_link_path_idx" ON "subjects_blocks_image_link" USING btree ("_path");
  CREATE INDEX "subjects_blocks_image_link_image_idx" ON "subjects_blocks_image_link" USING btree ("image_id");
  CREATE UNIQUE INDEX "subjects_blocks_image_link_locales_locale_parent_id_unique" ON "subjects_blocks_image_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_compact_card_order_idx" ON "subjects_blocks_compact_card" USING btree ("_order");
  CREATE INDEX "subjects_blocks_compact_card_parent_id_idx" ON "subjects_blocks_compact_card" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_compact_card_path_idx" ON "subjects_blocks_compact_card" USING btree ("_path");
  CREATE INDEX "subjects_blocks_compact_card_image_idx" ON "subjects_blocks_compact_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "subjects_blocks_compact_card_locales_locale_parent_id_unique" ON "subjects_blocks_compact_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_image_text_order_idx" ON "subjects_blocks_image_text" USING btree ("_order");
  CREATE INDEX "subjects_blocks_image_text_parent_id_idx" ON "subjects_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_image_text_path_idx" ON "subjects_blocks_image_text" USING btree ("_path");
  CREATE INDEX "subjects_blocks_image_text_image_idx" ON "subjects_blocks_image_text" USING btree ("image_id");
  CREATE UNIQUE INDEX "subjects_blocks_image_text_locales_locale_parent_id_unique" ON "subjects_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_timeline_items_order_idx" ON "subjects_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "subjects_blocks_timeline_items_parent_id_idx" ON "subjects_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_timeline_order_idx" ON "subjects_blocks_timeline" USING btree ("_order");
  CREATE INDEX "subjects_blocks_timeline_parent_id_idx" ON "subjects_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_timeline_path_idx" ON "subjects_blocks_timeline" USING btree ("_path");
  CREATE INDEX "subjects_blocks_calendar_view_order_idx" ON "subjects_blocks_calendar_view" USING btree ("_order");
  CREATE INDEX "subjects_blocks_calendar_view_parent_id_idx" ON "subjects_blocks_calendar_view" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_calendar_view_path_idx" ON "subjects_blocks_calendar_view" USING btree ("_path");
  CREATE INDEX "subjects_blocks_icon_block_order_idx" ON "subjects_blocks_icon_block" USING btree ("_order");
  CREATE INDEX "subjects_blocks_icon_block_parent_id_idx" ON "subjects_blocks_icon_block" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_icon_block_path_idx" ON "subjects_blocks_icon_block" USING btree ("_path");
  ALTER TABLE "contacts_rels" ADD CONSTRAINT "contacts_rels_calendars_fk" FOREIGN KEY ("calendars_id") REFERENCES "public"."calendars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_rels" ADD CONSTRAINT "subjects_rels_calendars_fk" FOREIGN KEY ("calendars_id") REFERENCES "public"."calendars"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "contacts_rels_calendars_id_idx" ON "contacts_rels" USING btree ("calendars_id");
  CREATE INDEX "subjects_rels_calendars_id_idx" ON "subjects_rels" USING btree ("calendars_id");
  DROP TYPE "public"."enum_articles_blocks_newsletter_scope";
  DROP TYPE "public"."enum__articles_v_blocks_newsletter_scope";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_articles_blocks_newsletter_scope" AS ENUM('article-all', 'article-category', 'event-all', 'event');
  CREATE TYPE "public"."enum__articles_v_blocks_newsletter_scope" AS ENUM('article-all', 'article-category', 'event-all', 'event');
  CREATE TABLE "articles_blocks_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"scope" "enum_articles_blocks_newsletter_scope" DEFAULT 'article-all',
  	"article_category_id" integer,
  	"event_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_newsletter_locales" (
  	"heading" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"scope" "enum__articles_v_blocks_newsletter_scope" DEFAULT 'article-all',
  	"article_category_id" integer,
  	"event_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_newsletter_locales" (
  	"heading" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "articles_blocks_form_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_latest_articles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_latest_articles_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_stats_block_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_stats_block_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_stats_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_stats_block_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_quick_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_quick_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_compact_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_compact_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_icon_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_form_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_latest_articles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_latest_articles_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_stats_block_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_stats_block_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_stats_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_stats_block_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_quick_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_quick_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_compact_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_compact_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_icon_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_cta_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_flex_content_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_flex_content_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_flex_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_flex_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_form_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_latest_articles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_latest_articles_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_stats_block_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_stats_block_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_stats_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_stats_block_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_quick_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_quick_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_contact_reference" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_feature_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_feature_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_logo_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_logo_grid_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_bar_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_bar_list_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_bar_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_testimonial_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_testimonial_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_testimonial" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_container" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_container_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_notice_card_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_notice_card_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_notice_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_link_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_link_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_icon_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_icon_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_event_list_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_event_list_events_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_event_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_event_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_image_link" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_image_link_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_compact_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_compact_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_image_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_calendar_view" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_icon_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_cta_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_flex_content_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_flex_content_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_flex_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_flex_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_form_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_latest_articles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_latest_articles_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_stats_block_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_stats_block_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_stats_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_stats_block_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_quick_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_quick_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_subject_reference" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_feature_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_feature_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_logo_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_logo_grid_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_bar_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_bar_list_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_bar_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_testimonial_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_testimonial_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_testimonial" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_container" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_container_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_notice_card_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_notice_card_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_notice_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_link_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_link_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_icon_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_icon_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_event_list_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_event_list_events_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_event_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_event_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_image_link" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_image_link_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_compact_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_compact_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_image_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_calendar_view" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_icon_block" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "articles_blocks_form_block" CASCADE;
  DROP TABLE "articles_blocks_latest_articles" CASCADE;
  DROP TABLE "articles_blocks_latest_articles_locales" CASCADE;
  DROP TABLE "articles_blocks_stats_block_items" CASCADE;
  DROP TABLE "articles_blocks_stats_block_items_locales" CASCADE;
  DROP TABLE "articles_blocks_stats_block" CASCADE;
  DROP TABLE "articles_blocks_stats_block_locales" CASCADE;
  DROP TABLE "articles_blocks_quick_links" CASCADE;
  DROP TABLE "articles_blocks_quick_links_locales" CASCADE;
  DROP TABLE "articles_blocks_section" CASCADE;
  DROP TABLE "articles_blocks_section_locales" CASCADE;
  DROP TABLE "articles_blocks_compact_card" CASCADE;
  DROP TABLE "articles_blocks_compact_card_locales" CASCADE;
  DROP TABLE "articles_blocks_icon_block" CASCADE;
  DROP TABLE "_articles_v_blocks_form_block" CASCADE;
  DROP TABLE "_articles_v_blocks_latest_articles" CASCADE;
  DROP TABLE "_articles_v_blocks_latest_articles_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_stats_block_items" CASCADE;
  DROP TABLE "_articles_v_blocks_stats_block_items_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_stats_block" CASCADE;
  DROP TABLE "_articles_v_blocks_stats_block_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_quick_links" CASCADE;
  DROP TABLE "_articles_v_blocks_quick_links_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_section" CASCADE;
  DROP TABLE "_articles_v_blocks_section_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_compact_card" CASCADE;
  DROP TABLE "_articles_v_blocks_compact_card_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_icon_block" CASCADE;
  DROP TABLE "contacts_blocks_cta_links" CASCADE;
  DROP TABLE "contacts_blocks_cta" CASCADE;
  DROP TABLE "contacts_blocks_cta_locales" CASCADE;
  DROP TABLE "contacts_blocks_flex_content_columns" CASCADE;
  DROP TABLE "contacts_blocks_flex_content_columns_locales" CASCADE;
  DROP TABLE "contacts_blocks_flex_content" CASCADE;
  DROP TABLE "contacts_blocks_flex_content_locales" CASCADE;
  DROP TABLE "contacts_blocks_form_block" CASCADE;
  DROP TABLE "contacts_blocks_latest_articles" CASCADE;
  DROP TABLE "contacts_blocks_latest_articles_locales" CASCADE;
  DROP TABLE "contacts_blocks_stats_block_items" CASCADE;
  DROP TABLE "contacts_blocks_stats_block_items_locales" CASCADE;
  DROP TABLE "contacts_blocks_stats_block" CASCADE;
  DROP TABLE "contacts_blocks_stats_block_locales" CASCADE;
  DROP TABLE "contacts_blocks_quick_links" CASCADE;
  DROP TABLE "contacts_blocks_quick_links_locales" CASCADE;
  DROP TABLE "contacts_blocks_section" CASCADE;
  DROP TABLE "contacts_blocks_section_locales" CASCADE;
  DROP TABLE "contacts_blocks_gallery_images" CASCADE;
  DROP TABLE "contacts_blocks_gallery" CASCADE;
  DROP TABLE "contacts_blocks_contact_reference" CASCADE;
  DROP TABLE "contacts_blocks_feature_card" CASCADE;
  DROP TABLE "contacts_blocks_feature_card_locales" CASCADE;
  DROP TABLE "contacts_blocks_logo_grid_items" CASCADE;
  DROP TABLE "contacts_blocks_logo_grid_items_locales" CASCADE;
  DROP TABLE "contacts_blocks_logo_grid" CASCADE;
  DROP TABLE "contacts_blocks_bar_list_items" CASCADE;
  DROP TABLE "contacts_blocks_bar_list_items_locales" CASCADE;
  DROP TABLE "contacts_blocks_bar_list" CASCADE;
  DROP TABLE "contacts_blocks_testimonial_items" CASCADE;
  DROP TABLE "contacts_blocks_testimonial_items_locales" CASCADE;
  DROP TABLE "contacts_blocks_testimonial" CASCADE;
  DROP TABLE "contacts_blocks_container" CASCADE;
  DROP TABLE "contacts_blocks_container_locales" CASCADE;
  DROP TABLE "contacts_blocks_notice_card_cards" CASCADE;
  DROP TABLE "contacts_blocks_notice_card_cards_locales" CASCADE;
  DROP TABLE "contacts_blocks_notice_card" CASCADE;
  DROP TABLE "contacts_blocks_link_card" CASCADE;
  DROP TABLE "contacts_blocks_link_card_locales" CASCADE;
  DROP TABLE "contacts_blocks_icon_card" CASCADE;
  DROP TABLE "contacts_blocks_icon_card_locales" CASCADE;
  DROP TABLE "contacts_blocks_event_list_events" CASCADE;
  DROP TABLE "contacts_blocks_event_list_events_locales" CASCADE;
  DROP TABLE "contacts_blocks_event_list" CASCADE;
  DROP TABLE "contacts_blocks_event_list_locales" CASCADE;
  DROP TABLE "contacts_blocks_image_link" CASCADE;
  DROP TABLE "contacts_blocks_image_link_locales" CASCADE;
  DROP TABLE "contacts_blocks_compact_card" CASCADE;
  DROP TABLE "contacts_blocks_compact_card_locales" CASCADE;
  DROP TABLE "contacts_blocks_image_text" CASCADE;
  DROP TABLE "contacts_blocks_image_text_locales" CASCADE;
  DROP TABLE "contacts_blocks_timeline_items" CASCADE;
  DROP TABLE "contacts_blocks_timeline" CASCADE;
  DROP TABLE "contacts_blocks_calendar_view" CASCADE;
  DROP TABLE "contacts_blocks_icon_block" CASCADE;
  DROP TABLE "subjects_blocks_cta_links" CASCADE;
  DROP TABLE "subjects_blocks_cta" CASCADE;
  DROP TABLE "subjects_blocks_cta_locales" CASCADE;
  DROP TABLE "subjects_blocks_flex_content_columns" CASCADE;
  DROP TABLE "subjects_blocks_flex_content_columns_locales" CASCADE;
  DROP TABLE "subjects_blocks_flex_content" CASCADE;
  DROP TABLE "subjects_blocks_flex_content_locales" CASCADE;
  DROP TABLE "subjects_blocks_form_block" CASCADE;
  DROP TABLE "subjects_blocks_latest_articles" CASCADE;
  DROP TABLE "subjects_blocks_latest_articles_locales" CASCADE;
  DROP TABLE "subjects_blocks_stats_block_items" CASCADE;
  DROP TABLE "subjects_blocks_stats_block_items_locales" CASCADE;
  DROP TABLE "subjects_blocks_stats_block" CASCADE;
  DROP TABLE "subjects_blocks_stats_block_locales" CASCADE;
  DROP TABLE "subjects_blocks_quick_links" CASCADE;
  DROP TABLE "subjects_blocks_quick_links_locales" CASCADE;
  DROP TABLE "subjects_blocks_section" CASCADE;
  DROP TABLE "subjects_blocks_section_locales" CASCADE;
  DROP TABLE "subjects_blocks_subject_reference" CASCADE;
  DROP TABLE "subjects_blocks_feature_card" CASCADE;
  DROP TABLE "subjects_blocks_feature_card_locales" CASCADE;
  DROP TABLE "subjects_blocks_logo_grid_items" CASCADE;
  DROP TABLE "subjects_blocks_logo_grid_items_locales" CASCADE;
  DROP TABLE "subjects_blocks_logo_grid" CASCADE;
  DROP TABLE "subjects_blocks_bar_list_items" CASCADE;
  DROP TABLE "subjects_blocks_bar_list_items_locales" CASCADE;
  DROP TABLE "subjects_blocks_bar_list" CASCADE;
  DROP TABLE "subjects_blocks_testimonial_items" CASCADE;
  DROP TABLE "subjects_blocks_testimonial_items_locales" CASCADE;
  DROP TABLE "subjects_blocks_testimonial" CASCADE;
  DROP TABLE "subjects_blocks_container" CASCADE;
  DROP TABLE "subjects_blocks_container_locales" CASCADE;
  DROP TABLE "subjects_blocks_notice_card_cards" CASCADE;
  DROP TABLE "subjects_blocks_notice_card_cards_locales" CASCADE;
  DROP TABLE "subjects_blocks_notice_card" CASCADE;
  DROP TABLE "subjects_blocks_link_card" CASCADE;
  DROP TABLE "subjects_blocks_link_card_locales" CASCADE;
  DROP TABLE "subjects_blocks_icon_card" CASCADE;
  DROP TABLE "subjects_blocks_icon_card_locales" CASCADE;
  DROP TABLE "subjects_blocks_event_list_events" CASCADE;
  DROP TABLE "subjects_blocks_event_list_events_locales" CASCADE;
  DROP TABLE "subjects_blocks_event_list" CASCADE;
  DROP TABLE "subjects_blocks_event_list_locales" CASCADE;
  DROP TABLE "subjects_blocks_image_link" CASCADE;
  DROP TABLE "subjects_blocks_image_link_locales" CASCADE;
  DROP TABLE "subjects_blocks_compact_card" CASCADE;
  DROP TABLE "subjects_blocks_compact_card_locales" CASCADE;
  DROP TABLE "subjects_blocks_image_text" CASCADE;
  DROP TABLE "subjects_blocks_image_text_locales" CASCADE;
  DROP TABLE "subjects_blocks_timeline_items" CASCADE;
  DROP TABLE "subjects_blocks_timeline" CASCADE;
  DROP TABLE "subjects_blocks_calendar_view" CASCADE;
  DROP TABLE "subjects_blocks_icon_block" CASCADE;
  ALTER TABLE "contacts_rels" DROP CONSTRAINT "contacts_rels_calendars_fk";
  
  ALTER TABLE "subjects_rels" DROP CONSTRAINT "subjects_rels_calendars_fk";
  
  DROP INDEX "contacts_rels_calendars_id_idx";
  DROP INDEX "subjects_rels_calendars_id_idx";
  ALTER TABLE "articles_blocks_newsletter" ADD CONSTRAINT "articles_blocks_newsletter_article_category_id_article_categories_id_fk" FOREIGN KEY ("article_category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_newsletter" ADD CONSTRAINT "articles_blocks_newsletter_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_newsletter" ADD CONSTRAINT "articles_blocks_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_newsletter_locales" ADD CONSTRAINT "articles_blocks_newsletter_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_newsletter" ADD CONSTRAINT "_articles_v_blocks_newsletter_article_category_id_article_categories_id_fk" FOREIGN KEY ("article_category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_newsletter" ADD CONSTRAINT "_articles_v_blocks_newsletter_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_newsletter" ADD CONSTRAINT "_articles_v_blocks_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_newsletter_locales" ADD CONSTRAINT "_articles_v_blocks_newsletter_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "articles_blocks_newsletter_order_idx" ON "articles_blocks_newsletter" USING btree ("_order");
  CREATE INDEX "articles_blocks_newsletter_parent_id_idx" ON "articles_blocks_newsletter" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_newsletter_path_idx" ON "articles_blocks_newsletter" USING btree ("_path");
  CREATE INDEX "articles_blocks_newsletter_article_category_idx" ON "articles_blocks_newsletter" USING btree ("article_category_id");
  CREATE INDEX "articles_blocks_newsletter_event_idx" ON "articles_blocks_newsletter" USING btree ("event_id");
  CREATE UNIQUE INDEX "articles_blocks_newsletter_locales_locale_parent_id_unique" ON "articles_blocks_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_newsletter_order_idx" ON "_articles_v_blocks_newsletter" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_newsletter_parent_id_idx" ON "_articles_v_blocks_newsletter" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_newsletter_path_idx" ON "_articles_v_blocks_newsletter" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_newsletter_article_category_idx" ON "_articles_v_blocks_newsletter" USING btree ("article_category_id");
  CREATE INDEX "_articles_v_blocks_newsletter_event_idx" ON "_articles_v_blocks_newsletter" USING btree ("event_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_newsletter_locales_locale_parent_id_uniqu" ON "_articles_v_blocks_newsletter_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "contacts_rels" DROP COLUMN "calendars_id";
  ALTER TABLE "subjects_rels" DROP COLUMN "calendars_id";
  DROP TYPE "public"."enum_articles_blocks_latest_articles_card_style";
  DROP TYPE "public"."enum_articles_blocks_latest_articles_button_style";
  DROP TYPE "public"."enum_articles_blocks_stats_block_items_icon_type";
  DROP TYPE "public"."enum_articles_blocks_stats_block_items_icon";
  DROP TYPE "public"."enum_articles_blocks_stats_block_style";
  DROP TYPE "public"."enum_articles_blocks_stats_block_width";
  DROP TYPE "public"."enum_articles_blocks_stats_block_alignment";
  DROP TYPE "public"."enum_articles_blocks_stats_block_gap";
  DROP TYPE "public"."enum_articles_blocks_quick_links_link_type";
  DROP TYPE "public"."enum_articles_blocks_quick_links_variant";
  DROP TYPE "public"."enum_articles_blocks_quick_links_style";
  DROP TYPE "public"."enum_articles_blocks_quick_links_size";
  DROP TYPE "public"."enum_articles_blocks_section_style";
  DROP TYPE "public"."enum_articles_blocks_compact_card_link_type";
  DROP TYPE "public"."enum_articles_blocks_compact_card_size";
  DROP TYPE "public"."enum_articles_blocks_icon_block_icon";
  DROP TYPE "public"."enum_articles_blocks_icon_block_style";
  DROP TYPE "public"."enum_articles_blocks_icon_block_shape";
  DROP TYPE "public"."enum_articles_blocks_icon_block_size";
  DROP TYPE "public"."enum__articles_v_blocks_latest_articles_card_style";
  DROP TYPE "public"."enum__articles_v_blocks_latest_articles_button_style";
  DROP TYPE "public"."enum__articles_v_blocks_stats_block_items_icon_type";
  DROP TYPE "public"."enum__articles_v_blocks_stats_block_items_icon";
  DROP TYPE "public"."enum__articles_v_blocks_stats_block_style";
  DROP TYPE "public"."enum__articles_v_blocks_stats_block_width";
  DROP TYPE "public"."enum__articles_v_blocks_stats_block_alignment";
  DROP TYPE "public"."enum__articles_v_blocks_stats_block_gap";
  DROP TYPE "public"."enum__articles_v_blocks_quick_links_link_type";
  DROP TYPE "public"."enum__articles_v_blocks_quick_links_variant";
  DROP TYPE "public"."enum__articles_v_blocks_quick_links_style";
  DROP TYPE "public"."enum__articles_v_blocks_quick_links_size";
  DROP TYPE "public"."enum__articles_v_blocks_section_style";
  DROP TYPE "public"."enum__articles_v_blocks_compact_card_link_type";
  DROP TYPE "public"."enum__articles_v_blocks_compact_card_size";
  DROP TYPE "public"."enum__articles_v_blocks_icon_block_icon";
  DROP TYPE "public"."enum__articles_v_blocks_icon_block_style";
  DROP TYPE "public"."enum__articles_v_blocks_icon_block_shape";
  DROP TYPE "public"."enum__articles_v_blocks_icon_block_size";
  DROP TYPE "public"."enum_contacts_blocks_cta_links_link_type";
  DROP TYPE "public"."enum_contacts_blocks_cta_links_link_appearance";
  DROP TYPE "public"."enum_contacts_blocks_cta_accent_color";
  DROP TYPE "public"."enum_contacts_blocks_flex_content_columns_padding";
  DROP TYPE "public"."enum_contacts_blocks_flex_content_style";
  DROP TYPE "public"."enum_contacts_blocks_flex_content_padding";
  DROP TYPE "public"."enum_contacts_blocks_flex_content_row_gap";
  DROP TYPE "public"."enum_contacts_blocks_latest_articles_card_style";
  DROP TYPE "public"."enum_contacts_blocks_latest_articles_button_style";
  DROP TYPE "public"."enum_contacts_blocks_stats_block_items_icon_type";
  DROP TYPE "public"."enum_contacts_blocks_stats_block_items_icon";
  DROP TYPE "public"."enum_contacts_blocks_stats_block_style";
  DROP TYPE "public"."enum_contacts_blocks_stats_block_width";
  DROP TYPE "public"."enum_contacts_blocks_stats_block_alignment";
  DROP TYPE "public"."enum_contacts_blocks_stats_block_gap";
  DROP TYPE "public"."enum_contacts_blocks_quick_links_link_type";
  DROP TYPE "public"."enum_contacts_blocks_quick_links_variant";
  DROP TYPE "public"."enum_contacts_blocks_quick_links_style";
  DROP TYPE "public"."enum_contacts_blocks_quick_links_size";
  DROP TYPE "public"."enum_contacts_blocks_section_style";
  DROP TYPE "public"."enum_contacts_blocks_gallery_display_mode";
  DROP TYPE "public"."enum_contacts_blocks_gallery_columns";
  DROP TYPE "public"."enum_contacts_blocks_gallery_button_style";
  DROP TYPE "public"."enum_contacts_blocks_feature_card_style";
  DROP TYPE "public"."enum_contacts_blocks_feature_card_image_position";
  DROP TYPE "public"."enum_contacts_blocks_feature_card_link_type";
  DROP TYPE "public"."enum_contacts_blocks_feature_card_size";
  DROP TYPE "public"."enum_contacts_blocks_logo_grid_items_link_type";
  DROP TYPE "public"."enum_contacts_blocks_logo_grid_columns";
  DROP TYPE "public"."enum_contacts_blocks_testimonial_items_source";
  DROP TYPE "public"."enum_contacts_blocks_testimonial_style";
  DROP TYPE "public"."enum_contacts_blocks_testimonial_columns";
  DROP TYPE "public"."enum_contacts_blocks_testimonial_size";
  DROP TYPE "public"."enum_contacts_blocks_container_style";
  DROP TYPE "public"."enum_contacts_blocks_container_padding";
  DROP TYPE "public"."enum_contacts_blocks_container_width";
  DROP TYPE "public"."enum_contacts_blocks_container_background_override";
  DROP TYPE "public"."enum_contacts_blocks_notice_card_cards_icon";
  DROP TYPE "public"."enum_contacts_blocks_notice_card_cards_link_type";
  DROP TYPE "public"."enum_contacts_blocks_notice_card_variant";
  DROP TYPE "public"."enum_contacts_blocks_link_card_style";
  DROP TYPE "public"."enum_contacts_blocks_link_card_icon";
  DROP TYPE "public"."enum_contacts_blocks_link_card_link_type";
  DROP TYPE "public"."enum_contacts_blocks_link_card_size";
  DROP TYPE "public"."enum_contacts_blocks_icon_card_style";
  DROP TYPE "public"."enum_contacts_blocks_icon_card_icon";
  DROP TYPE "public"."enum_contacts_blocks_icon_card_size";
  DROP TYPE "public"."enum_contacts_blocks_event_list_events_link_type";
  DROP TYPE "public"."enum_contacts_blocks_event_list_size";
  DROP TYPE "public"."enum_contacts_blocks_image_link_link_type";
  DROP TYPE "public"."enum_contacts_blocks_image_link_size";
  DROP TYPE "public"."enum_contacts_blocks_compact_card_link_type";
  DROP TYPE "public"."enum_contacts_blocks_compact_card_size";
  DROP TYPE "public"."enum_contacts_blocks_image_text_image_position";
  DROP TYPE "public"."enum_contacts_blocks_image_text_size_mode";
  DROP TYPE "public"."enum_contacts_blocks_image_text_aspect_ratio";
  DROP TYPE "public"."enum_contacts_blocks_image_text_fit";
  DROP TYPE "public"."enum_contacts_blocks_timeline_items_dot_style";
  DROP TYPE "public"."enum_contacts_blocks_icon_block_icon";
  DROP TYPE "public"."enum_contacts_blocks_icon_block_style";
  DROP TYPE "public"."enum_contacts_blocks_icon_block_shape";
  DROP TYPE "public"."enum_contacts_blocks_icon_block_size";
  DROP TYPE "public"."enum_subjects_blocks_cta_links_link_type";
  DROP TYPE "public"."enum_subjects_blocks_cta_links_link_appearance";
  DROP TYPE "public"."enum_subjects_blocks_cta_accent_color";
  DROP TYPE "public"."enum_subjects_blocks_flex_content_columns_padding";
  DROP TYPE "public"."enum_subjects_blocks_flex_content_style";
  DROP TYPE "public"."enum_subjects_blocks_flex_content_padding";
  DROP TYPE "public"."enum_subjects_blocks_flex_content_row_gap";
  DROP TYPE "public"."enum_subjects_blocks_latest_articles_card_style";
  DROP TYPE "public"."enum_subjects_blocks_latest_articles_button_style";
  DROP TYPE "public"."enum_subjects_blocks_stats_block_items_icon_type";
  DROP TYPE "public"."enum_subjects_blocks_stats_block_items_icon";
  DROP TYPE "public"."enum_subjects_blocks_stats_block_style";
  DROP TYPE "public"."enum_subjects_blocks_stats_block_width";
  DROP TYPE "public"."enum_subjects_blocks_stats_block_alignment";
  DROP TYPE "public"."enum_subjects_blocks_stats_block_gap";
  DROP TYPE "public"."enum_subjects_blocks_quick_links_link_type";
  DROP TYPE "public"."enum_subjects_blocks_quick_links_variant";
  DROP TYPE "public"."enum_subjects_blocks_quick_links_style";
  DROP TYPE "public"."enum_subjects_blocks_quick_links_size";
  DROP TYPE "public"."enum_subjects_blocks_section_style";
  DROP TYPE "public"."enum_subjects_blocks_feature_card_style";
  DROP TYPE "public"."enum_subjects_blocks_feature_card_image_position";
  DROP TYPE "public"."enum_subjects_blocks_feature_card_link_type";
  DROP TYPE "public"."enum_subjects_blocks_feature_card_size";
  DROP TYPE "public"."enum_subjects_blocks_logo_grid_items_link_type";
  DROP TYPE "public"."enum_subjects_blocks_logo_grid_columns";
  DROP TYPE "public"."enum_subjects_blocks_testimonial_items_source";
  DROP TYPE "public"."enum_subjects_blocks_testimonial_style";
  DROP TYPE "public"."enum_subjects_blocks_testimonial_columns";
  DROP TYPE "public"."enum_subjects_blocks_testimonial_size";
  DROP TYPE "public"."enum_subjects_blocks_container_style";
  DROP TYPE "public"."enum_subjects_blocks_container_padding";
  DROP TYPE "public"."enum_subjects_blocks_container_width";
  DROP TYPE "public"."enum_subjects_blocks_container_background_override";
  DROP TYPE "public"."enum_subjects_blocks_notice_card_cards_icon";
  DROP TYPE "public"."enum_subjects_blocks_notice_card_cards_link_type";
  DROP TYPE "public"."enum_subjects_blocks_notice_card_variant";
  DROP TYPE "public"."enum_subjects_blocks_link_card_style";
  DROP TYPE "public"."enum_subjects_blocks_link_card_icon";
  DROP TYPE "public"."enum_subjects_blocks_link_card_link_type";
  DROP TYPE "public"."enum_subjects_blocks_link_card_size";
  DROP TYPE "public"."enum_subjects_blocks_icon_card_style";
  DROP TYPE "public"."enum_subjects_blocks_icon_card_icon";
  DROP TYPE "public"."enum_subjects_blocks_icon_card_size";
  DROP TYPE "public"."enum_subjects_blocks_event_list_events_link_type";
  DROP TYPE "public"."enum_subjects_blocks_event_list_size";
  DROP TYPE "public"."enum_subjects_blocks_image_link_link_type";
  DROP TYPE "public"."enum_subjects_blocks_image_link_size";
  DROP TYPE "public"."enum_subjects_blocks_compact_card_link_type";
  DROP TYPE "public"."enum_subjects_blocks_compact_card_size";
  DROP TYPE "public"."enum_subjects_blocks_image_text_image_position";
  DROP TYPE "public"."enum_subjects_blocks_image_text_size_mode";
  DROP TYPE "public"."enum_subjects_blocks_image_text_aspect_ratio";
  DROP TYPE "public"."enum_subjects_blocks_image_text_fit";
  DROP TYPE "public"."enum_subjects_blocks_timeline_items_dot_style";
  DROP TYPE "public"."enum_subjects_blocks_icon_block_icon";
  DROP TYPE "public"."enum_subjects_blocks_icon_block_style";
  DROP TYPE "public"."enum_subjects_blocks_icon_block_shape";
  DROP TYPE "public"."enum_subjects_blocks_icon_block_size";`)
}
