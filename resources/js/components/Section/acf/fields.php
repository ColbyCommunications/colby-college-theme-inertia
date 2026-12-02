<?php

if ( function_exists( 'acf_add_local_field_group' ) ) :

if ( ! function_exists( 'colby_section_column_layouts' ) ) {
  function colby_section_column_layouts( string $col ): array {
    return array(
      "layout_section_{$col}_paragraph" => array(
        'key'        => "layout_section_{$col}_paragraph",
        'name'       => 'paragraph',
        'label'      => 'Paragraph',
        'display'    => 'block',
        'sub_fields' => array(
          array(
            'key'          => "field_section_{$col}_clone_paragraph",
            'label'        => 'Paragraph',
            'name'         => 'paragraph_clone',
            'type'         => 'clone',
            'clone'        => array( 0 => 'group_637634c513270' ),
            'display'      => 'seamless',
            'prefix_label' => 0,
            'prefix_name'  => 0,
          ),
        ),
      ),
      "layout_section_{$col}_context_section" => array(
        'key'        => "layout_section_{$col}_context_section",
        'name'       => 'context_section',
        'label'      => 'Context Section',
        'display'    => 'block',
        'sub_fields' => array(
          array(
            'key'           => "field_section_{$col}_cs_align",
            'label'         => 'Align',
            'name'          => 'align',
            'type'          => 'radio',
            'choices'       => array(
              'left'   => 'Left',
              'center' => 'Center',
            ),
            'default_value' => 'left',
            'return_format' => 'value',
            'layout'        => 'horizontal',
            'wrapper'       => array( 'width' => '25' ),
          ),
          array(
            'key'           => "field_section_{$col}_cs_size",
            'label'         => 'Size',
            'name'          => 'size',
            'type'          => 'radio',
            'choices'       => array(
              'medium' => 'Medium',
              'large'  => 'Large',
            ),
            'default_value' => 'medium',
            'return_format' => 'value',
            'layout'        => 'horizontal',
            'wrapper'       => array( 'width' => '25' ),
          ),
          array(
            'key'          => "field_section_{$col}_clone_context",
            'label'        => 'Context',
            'name'         => 'context_clone',
            'type'         => 'clone',
            'clone'        => array( 0 => 'group_62eff83a5aa1e' ),
            'display'      => 'seamless',
            'prefix_label' => 0,
            'prefix_name'  => 0,
          ),
        ),
      ),
      "layout_section_{$col}_grid" => array(
        'key'        => "layout_section_{$col}_grid",
        'name'       => 'grid',
        'label'      => 'Grid',
        'display'    => 'block',
        'sub_fields' => array(
          array(
            'key'          => "field_section_{$col}_clone_grid",
            'label'        => 'Grid',
            'name'         => 'grid_clone',
            'type'         => 'clone',
            'clone'        => array( 0 => 'group_grid_block' ),
            'display'      => 'seamless',
            'prefix_label' => 0,
            'prefix_name'  => 0,
          ),
        ),
      ),
      "layout_section_{$col}_mosaic" => array(
        'key'        => "layout_section_{$col}_mosaic",
        'name'       => 'mosaic',
        'label'      => 'Mosaic',
        'display'    => 'block',
        'sub_fields' => array(
          array(
            'key'          => "field_section_{$col}_clone_mosaic",
            'label'        => 'Mosaic',
            'name'         => 'mosaic_clone',
            'type'         => 'clone',
            'clone'        => array( 0 => 'group_mosaic_block' ),
            'display'      => 'seamless',
            'prefix_label' => 0,
            'prefix_name'  => 0,
          ),
        ),
      ),
      "layout_section_{$col}_embed" => array(
        'key'        => "layout_section_{$col}_embed",
        'name'       => 'embed',
        'label'      => 'Embed',
        'display'    => 'block',
        'sub_fields' => array(
          array(
            'key'          => "field_section_{$col}_clone_embed",
            'label'        => 'Embed',
            'name'         => 'embed_clone',
            'type'         => 'clone',
            'clone'        => array( 0 => 'group_63caf7a3df4c7' ),
            'display'      => 'seamless',
            'prefix_label' => 0,
            'prefix_name'  => 0,
          ),
        ),
      ),
    );
  }
}

$padding_choices = array(
  'none'   => 'None',
  'narrow' => 'Narrow',
  'medium' => 'Medium',
  'large'  => 'Large',
  'xlarge' => 'Extra Large',
);

acf_add_local_field_group( array(
  'key'    => 'group_section_block',
  'title'  => 'Section',
  'fields' => array(
    array(
      'key'           => 'field_section_columns',
      'label'         => 'Columns',
      'name'          => 'columns',
      'type'          => 'select',
      'wrapper'       => array( 'width' => '33' ),
      'choices'       => array(
        '1' => '1 Column',
        '2' => '2 Columns',
        '3' => '3 Columns',
      ),
      'default_value' => '1',
      'return_format' => 'value',
    ),
    array(
      'key'           => 'field_section_padding_y',
      'label'         => 'Vertical Padding',
      'name'          => 'padding_y',
      'type'          => 'select',
      'wrapper'       => array( 'width' => '33' ),
      'choices'       => $padding_choices,
      'default_value' => 'medium',
      'return_format' => 'value',
    ),
    array(
      'key'           => 'field_section_padding_x',
      'label'         => 'Horizontal Padding',
      'name'          => 'padding_x',
      'type'          => 'select',
      'wrapper'       => array( 'width' => '34' ),
      'choices'       => $padding_choices,
      'default_value' => 'none',
      'return_format' => 'value',
    ),
    array(
      'key'           => 'field_section_bg_color',
      'label'         => 'Background Color',
      'name'          => 'background_color',
      'type'          => 'color_picker',
      'wrapper'       => array( 'width' => '33' ),
      'default_value' => '',
    ),
    array(
      'key'           => 'field_section_border',
      'label'         => 'Top Border',
      'name'          => 'border',
      'type'          => 'true_false',
      'wrapper'       => array( 'width' => '33' ),
      'default_value' => 0,
      'ui'            => 1,
    ),
    array(
      'key'               => 'field_section_border_color',
      'label'             => 'Border Color',
      'name'              => 'border_color',
      'type'              => 'color_picker',
      'wrapper'           => array( 'width' => '34' ),
      'default_value'     => '',
      'conditional_logic' => array(
        array(
          array(
            'field'    => 'field_section_border',
            'operator' => '==',
            'value'    => '1',
          ),
        ),
      ),
    ),
    array(
      'key'          => 'field_section_column_a',
      'label'        => 'Column A',
      'name'         => 'column_a',
      'type'         => 'flexible_content',
      'button_label' => 'Add Block to Column A',
      'layouts'      => colby_section_column_layouts( 'a' ),
    ),
    array(
      'key'               => 'field_section_column_b',
      'label'             => 'Column B',
      'name'              => 'column_b',
      'type'              => 'flexible_content',
      'button_label'      => 'Add Block to Column B',
      'layouts'           => colby_section_column_layouts( 'b' ),
      'conditional_logic' => array(
        array(
          array(
            'field'    => 'field_section_columns',
            'operator' => '==',
            'value'    => '2',
          ),
        ),
        array(
          array(
            'field'    => 'field_section_columns',
            'operator' => '==',
            'value'    => '3',
          ),
        ),
      ),
    ),
    array(
      'key'               => 'field_section_column_c',
      'label'             => 'Column C',
      'name'              => 'column_c',
      'type'              => 'flexible_content',
      'button_label'      => 'Add Block to Column C',
      'layouts'           => colby_section_column_layouts( 'c' ),
      'conditional_logic' => array(
        array(
          array(
            'field'    => 'field_section_columns',
            'operator' => '==',
            'value'    => '3',
          ),
        ),
      ),
    ),
  ),
  'location' => array(
    array(
      array(
        'param'    => 'block',
        'operator' => '==',
        'value'    => 'acf/section',
      ),
    ),
  ),
  'active' => true,
) );

endif;