module.exports = {
  multipass: true,
  js2svg: { indent: 0, pretty: false },
  plugins: [
    'cleanupAttrs',
    'removeDoctype',
    'removeXMLProcInst',
    'removeComments',
    'removeMetadata',
    'removeEditorsNSData',
    'convertStyleToAttrs',
    'cleanupIDs',
    'removeUselessDefs',
    'convertPathData',
    'convertTransform',
    'removeUnknownsAndDefaults',
    'removeNonInheritableGroupAttrs',
    'removeUselessStrokeAndFill',
    'removeEmptyText',
    'removeEmptyContainers',
    { name: 'removeAttrs', params: { attrs: '(stroke-linecap|stroke-linejoin)' } },
    { name: 'sortAttrs' }
  ]
}
