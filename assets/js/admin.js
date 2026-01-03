jQuery(document).ready(function($) {
    $('#wgpw-add-warranty').on('click', function(e) {
        e.preventDefault();
        var $list = $('#wgpw-warranties-list');
        var index = $list.children().length;
        var newField = $('<div style="margin-bottom: 20px; border: 1px solid #ddd; padding: 10px;">' +
            '<p>' +
            '<label>Warranty Name</label><br>' +
            '<input type="text" class="short" name="wgpw_warranties[' + index + '][name]" id="wgpw_warranty_name_' + index + '" placeholder="e.g., 1-Year Warranty" />' +
            '</p>' +
            '<p>' +
            '<label>Expiry Date (optional)</label><br>' +
            '<input type="date" id="wgpw_warranty_expiry_' + index + '" name="wgpw_warranties[' + index + '][expiry]" />' +
            '</p>' +
            '<p>' +
            '<label>Tooltip Description (optional)</label><br>' +
            '<textarea name="wgpw_warranties[' + index + '][description]" id="wgpw_warranty_description_' + index + '" placeholder="Extra info shown on hover" rows="3"></textarea>' +
            '</p>' +
            '<button type="button" class="button wgpw-remove-warranty">Remove</button>' +
            '</div>');
        $list.append(newField);
    });

    $(document).on('click', '.wgpw-remove-warranty', function(e) {
        e.preventDefault();
        $(this).closest('div').remove();
    });
});
