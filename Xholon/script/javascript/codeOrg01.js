/*
code.org  Minecraft Voyage Aquatic
https://studio.code.org/s/aquatic/lessons/1/levels/6
https://studio.code.org/s/aquatic

Ken Webb
October 1, 2021
based on Luke September 30, 2021
codeOrg01.js

the page uses:
React Developer Tools
blockly
phaser sprite image sheets
*/

// 6
repeatUntilGoal(function () {
  moveForward();
  turn("right");
  moveForward();
  turn("left");
});

// 8
repeatUntilGoal(function () {
  moveForward();
  ifPath('right', function () {
    turn("right");
  });
});

/*
moveForward();
turn("left");
*/

// 9
repeatUntilGoal(function () {
  moveForward();
  ifStandingOn('blueCoralBlock', function () {
    turn("right");
  });
  ifStandingOn('redCoralBlock', function () {
    turn("left");
  });
});

// 10
repeatUntilGoal(function () {
  moveForward();
  ifStandingOn('seaLantern', function () {
    turn("right");
  });
});

// 11
repeatUntilConduit(function () {
  moveForward();
  ifStandingOnLimit('seaLantern', function () {
    turn("right");
  });
  placePrismarine();
});

// 12
for (var count = 0; count < 10; count++) {
  ifPath('ahead', function () {
    placeBlock("polishedGranite");
    moveForward();
  });
  ifStandingOn('sand', function () {
    spawnEntity("cod");
    turn("left");
  });
}

// can keep playing 12
// https://studio.code.org/c/1447496228

/*  videos
https://youtu.be/JZjUGd8Dk_Y

<iframe width="1265" height="711" src="https://www.youtube.com/embed/JZjUGd8Dk_Y" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

{
  "ns": "yt",
  "el": "embedded",
  "cpn": "RJnyaOx3812xnrnS",
  "docid": "JZjUGd8Dk_Y",
  "ver": 2,
  "referrer": "https://www.youtube-nocookie.com/embed/JZjUGd8Dk_Y/?autoplay=1&enablejsapi=1&iv_load_policy=3&modestbranding=1&rel=0&showinfo=1&v=JZjUGd8Dk_Y&wmode=transparent",
  "cmt": "61.861",
  "ei": "miFXYdv6OZ-Hir4Px_S7iA8",
  "fmt": "247",
  "fs": "0",
  "rt": "215.214",
  "of": "2dVkz7e1rF9t_XNU6wGWIw",
  "euri": "https://studio.code.org/",
  "lact": 3,
  "cl": "399829848",
  "mos": 0,
  "state": "e",
  "vm": "CAEQABgEOjJBS1JhaHdBTDJQdnVZaVd1UnJIMG5mcEZ4MUZzQkRWX2pFNDJRbk9fcUR1X3ljN1lTQWJfQVBta0tETE1FbWxWa21zVGowalpBSnpCaWFBWWFUSVRPUlB3OFllcWpoQnRuMXF5bkl1V3NWbU1kNkJZbk5rM0UwaVU1b3hYSlk2ZG42V1JGVUs4VVlpQWgxTHc0OFU",
  "volume": 100,
  "cbr": "Firefox",
  "cbrver": "92.0",
  "c": "WEB_EMBEDDED_PLAYER",
  "cver": "1.20210928.1.1",
  "cplayer": "UNIPLAYER",
  "cos": "X11",
  "cplatform": "DESKTOP",
  "autoplay": "1",
  "hl": "en_US",
  "cr": "CA",
  "len": "61.861",
  "fexp": "23748146,23848210,23983296,24001373,24002022,24002025,24002923,24004644,24007246,24027702,24058861,24064555,24080738,24082662",
  "afmt": "251",
  "size": "1265:711",
  "muted": "0",
  "vct": "61.861",
  "vd": "61.861",
  "vpl": "0.000-61.861",
  "vbu": "0.000-61.861",
  "vpa": "1",
  "vsk": "0",
  "ven": "1",
  "vpr": "1",
  "vrs": "2",
  "vns": "2",
  "vec": "null",
  "vemsg": "",
  "vvol": "1",
  "vdom": "1",
  "vsrc": "1",
  "vw": "1265",
  "vh": "711",
  "lct": "61.861",
  "lsk": false,
  "lmf": false,
  "lbw": "2553283.647",
  "lhd": "0.067",
  "lst": "0.000",
  "laa": "itag_251_type_3_seg_6_range_1029831-1064394_time_60.0-61.9_off_0_len_34564_end_1_eos_1",
  "lva": "itag_247_type_3_seg_11_range_4777665-5041129_time_56.3-61.8_off_0_len_263465_end_1_eos_1",
  "lar": "itag_251_type_3_seg_6_range_1029831-1064394_time_60.0-61.9_off_0_len_34564_end_1_eos_1",
  "lvr": "itag_247_type_3_seg_11_range_4777665-5041129_time_56.3-61.8_off_0_len_263465_end_1_eos_1",
  "laq": "0",
  "lvq": "0",
  "lab": "0.000-61.861",
  "lvb": "0.000-61.840",
  "ismb": 12510000,
  "relative_loudness": "-11.500",
  "optimal_format": "720p",
  "user_qual": 0,
  "release_version": "youtube.player.web_20210928_1_RC1",
  "debug_videoId": "JZjUGd8Dk_Y",
  "0sz": "false",
  "op": "",
  "yof": "true",
  "dis": "",
  "gpu": "GeForce_GTX_480/PCIe/SSE2",
  "debug_playbackQuality": "hd720",
  "debug_date": "Fri Oct 01 2021 11:00:01 GMT-0400 (Eastern Daylight Time)"
}
*/

// source:"<xml><block type="craft_chickenSpawned" deletable="false"><statement name="WHEN_SPAWNED"><block type="craft_moveForward"><next><block type="craft_entityTurnLR"><title name="DIR">left</title><next><block type="craft_playSound"><title name="TYPE">chickenBawk</title></block></next></block></next></block></statement></block></xml>"


