// A WebGL constructor can exist even when the browser refuses a context.
// Perform the check only for a 3D route. The preloader, loader and renderer
// share this one canvas, including when a download is retried.
function bookSurface(){
 if(bookSurface.pending)return bookSurface.pending
 const mobile=matchMedia('(max-width: 940px), (pointer: coarse)').matches||navigator.deviceMemory<=4
 const canvas=document.createElement('canvas')
 // Only a desktop page turn needs to copy a previous frame.
 const contextOptions={alpha:true,antialias:true,preserveDrawingBuffer:!mobile,powerPreference:'low-power'}
 let context
 try{context=canvas.getContext('webgl2',contextOptions)||canvas.getContext('webgl',contextOptions)}catch{}
 return bookSurface.pending={canvas,context,contextOptions,mobile}
}
function graphicsFile(files){
 return bookSurface().context?files.gpu:files.cpu
}
