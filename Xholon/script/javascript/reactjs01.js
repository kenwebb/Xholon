/**
Explore similarities between Xholon and ReactJS.
Ken Webb
13 Sept 2023
reactjs01.js

TODO use babel to transform reactjs to Xholon ?
- Xholon workbook: Transform ReactJS to Xholon
 */

// https://react.dev/
/*
function Video({ video }) {
  return (
    <div>
      <Thumbnail video={video} />
      <a href={video.url}>
        <h3>{video.title}</h3>
        <p>{video.description}</p>
      </a>
      <LikeButton video={video} />
    </div>
  );
}
*/

// a Xholonic version
((video) => {

const Video = (video) => {
  return (
    `<div>
      <Thumbnail video="${video}" />
      <a href="${video.url}">
        <h3>${video.title}</h3>
        <p>${video.description}</p>
      </a>
      <LikeButton video="${video}" />
    </div>`
  );
}

const xmlstr = Video(video);
xh.root().append(xmlstr);
return xmlstr;
})({
url: "https://www.primordion.com/choco",
title: "Choco Loco",
description: "Choco goes crazy."
})

/* result
'<div>
      <Thumbnail video="[object Object]" />
      <a href="https://www.primordion.com/choco">
        <h3>Choco Loco</h3>
        <p>Choco goes crazy.</p>
      </a>
      <LikeButton video="[object Object]" />
    </div>'
*/

// this also works, 22 Sept 2023
// a Xholonic version
((video) => {

const Video = (video) => `<div><Thumbnail video="${video}" /><a href="${video.url}"><h3>${video.title}</h3><p>${video.description}</p></a><LikeButton video="${video}" /></div>`

const xmlstr = Video(video);
xh.root().append(xmlstr);
return xmlstr;
})({
url: "https://www.primordion.com/choco",
title: "Choco Loco",
description: "Choco goes crazy."
})

