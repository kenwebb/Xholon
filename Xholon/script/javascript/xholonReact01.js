// Ken Webb
// 1 May 2023
// xholonReact01
// all of these work in Dev Tools
// the basic syntax is from React GWP LinksComponent.js

(() => {
  const OpenURLButton = ({url, children}) => {
    console.log("testing")
    console.log(url)
    console.log(children)
  }
  OpenURLButton({url:"xyz", children:[1,2,3]});
  return `testing2 ${url} ${children}`
})()


(() => {
  const OpenURLButton = ({url, children}) => {
    //console.log("testing")
    //console.log(url)
    //console.log(children)
    return `testing ${url} ${children}`
  }
  return OpenURLButton({url:"xyz", children:[1,2,3]});
})()


(() => {
  const OpenURLButton = ({url, children}) => {
    return `testing ${url} ${children}`
  }
  return OpenURLButton({url:"xyz", children:[1,2,3]});
})()

// babel
// https://babeljs.io/repl# .....

(() => {
  const jsxs = (view, obj) => obj.children[props]
  const jsx = (text, obj) => 123
  const View = null
  const Text = "text"
  const OpenURLButton = null
  const i18n = str => str + "..."
  const styles = {
    container: {}
  }
  const cstyles = {
    bodytext: {}
  }

  const Links = (props) =>
    jsxs(View, {
      style: styles.container,
      children: [
        jsx(Text, {
          style: cstyles.bodytext,
          children: i18n("linktext")
        }),
        jsx(OpenURLButton, {
          url: i18n("linkurl.0"),
          children: i18n("linkurltext.0")
        }),
        jsx(OpenURLButton, {
          url: i18n("linkurl.1"),
          children: i18n("linkurltext.1")
        }),
        jsx(OpenURLButton, {
          url: i18n("linkurl.2"),
          children: i18n("linkurltext.2")
        })
      ]
    });

  //console.log(Links("abc"))
  console.log(Links(1))
  return i18n("yui")

})()


