function submitInfoRequest() {
  // source: https://developers.thomsonreuters.com/open-permid/calais-tagging-restful-api/docs?content=4309&type=documentation_item
  // this uses jQuery
  // This is Calais Tagging Request sample code in Javascript
  $('#info').html("Please wait...");
  $('#fullRes').val("");
  $('#fullRes').attr("rows", 8);
  $.support.cors = true;
  var inputData = $('#inputText').val();
  var token = $('#token').val();
  var ajaxOpts = {
    type: 'POST',
    dataType: "text",
    data: inputData,//"IBM is a company in the USA",
    url: "https://api.thomsonreuters.com/permid/calais?access-token=" + token,
    beforeSend: function ( jqXHR, settings ) {
      jqXHR.setRequestHeader('Content-Type', 'text/raw');            
      jqXHR.setRequestHeader('OutputFormat', 'application/json');
      jqXHR.setRequestHeader('X-AG-Access-Token', 'YOUR-TOKEN-HERE');
    },
    success: function ( data, textStatus, jqXHR ) {
      var json = jQuery.parseJSON( jqXHR.responseText );
      var map = new Object();
      for(var i in json) {
        var p = json[i];
        for (var key in p) {
          if (p.hasOwnProperty(key) && (key == "name")) {
            if(p.hasOwnProperty('_type')) {
              if(!map.hasOwnProperty(p._type)) {map[p._type] = "";}
              if(p.hasOwnProperty('resolutions')) {
                map[p._type] = map[p._type] + "<td class = 'tooltip colorTd'>\n <b>" + p[key] + "</b> \n<span>Full Name: "
                    + p.resolutions[0].name + "<br/>";
                if(p.resolutions[0].hasOwnProperty('openpermid')) {
                  map[p._type] = map[p._type] + "<br/>OpenPermid: " + p.resolutions[0].openpermid;
                }
                map[p._type] = map[p._type] + "</span></td>";
              }
              else {
                map[p._type] = map[p._type] + "<td class='colorTd'>";
                map[p._type] = map[p._type] + p[key];
                map[p._type] = map[p._type] + "</td>";
              }
            }
          }
        }
      }

      var strTable = "<table>";
      for (var mapKey in map) {
        strTable += "<tr><th>"+mapKey+"</th><td style='padding:0 3px 0 3px;'/>"
        strTable += map[mapKey]+"</tr><tr/>";
      }
      strTable += "</table>";
      if(strTable == "<table></table>") {
        strTable = "Sorry, no match found.";
      }
      else {
        strTable = "For full data try hovering over the results...<br/><br/>" + strTable;
      }
      $('#info').html(strTable);
      $('#fullRes').attr("rows", 60);
      $('#fullRes').val(JSON.stringify(json, undefined, 2));
    }, // end success: function()
    error: function ( jqXHR, textStatus, errorThrown ) {
      $('#info').html("<h2>" + textStatus + "</h2><br/>" + jqXHR.state() + "<br/>" + errorThrown);
    }
  }; // end ajaxOpts
  $.ajax(ajaxOpts);
}

