function e(e,t,n){let r;try{r=new URL(e,t).href}catch{return!1}return n.some(e=>r.startsWith(e))}const t=`https://cdn.jsdelivr.net/pyodide/v314.0.8/full/`;{let n=self,r=[t],i=String(n.location?.href||`http://localhost/`),a=n.fetch?.bind(n),o=e=>/* @__PURE__ */ TypeError(`Network access from exercise code is blocked (${e}).`),s=(t,n)=>{let s=typeof t==`string`?t:t?.url??String(t);return a&&e(s,i,r)?a(t,n):Promise.reject(o(s))},c=n.XMLHttpRequest;class l extends (c||Object){open(t,n,...a){if(!c||!e(String(n),i,r))throw o(String(n));return super.open(t,n,...a)}}let u=function(){throw o(`socket`)},d=(e,t)=>{for(let r=n;r&&r!==Object.prototype;r=Object.getPrototypeOf(r))if(r===n||Object.prototype.hasOwnProperty.call(r,e))try{Object.defineProperty(r,e,{value:t,writable:!1,configurable:!1})}catch{}};d(`fetch`,s),d(`XMLHttpRequest`,l),d(`WebSocket`,u),d(`EventSource`,u),d(`importScripts`,()=>{throw o(`importScripts`)})}let n=null;function r(){return n??=(async()=>(await import(
/* @vite-ignore */
`${t}pyodide.mjs`)).loadPyodide({indexURL:t}))()}let i=!1;self.onmessage=async e=>{let{id:t,kind:n,setup:a=``,code:o,tests:s=[]}=e.data;try{let e=await r();i||=(e.runPython(`
import json, sys, io, traceback

def __fde_exec(sources):
    g = {"__name__": "__main__"}
    buf = io.StringIO()
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout = sys.stderr = buf
    err = None
    try:
        for name, src in sources:
            if src.strip():
                exec(compile(src, name, "exec"), g)
    except BaseException as e:
        frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename.startswith("<")]
        where = ""
        if frames:
            f = frames[-1]
            label = {"<code>": "your code", "<test>": "the test", "<setup>": "the setup"}.get(f.filename, f.filename)
            where = "Line %d of %s: " % (f.lineno, label)
        msg = str(e)
        if isinstance(e, AssertionError) and not msg:
            msg = "assertion failed"
        err = where + type(e).__name__ + (": " + msg if msg else "")
    finally:
        sys.stdout, sys.stderr = old_out, old_err
    return buf.getvalue(), err

def __fde_main(payload):
    p = json.loads(payload)
    base = [("<setup>", p.get("setup", "")), ("<code>", p["code"])]
    if p["kind"] == "run":
        out, err = __fde_exec(base)
        return json.dumps({"stdout": out, "error": err})
    out, err = __fde_exec(base)
    results = []
    for t in p["tests"]:
        if err:
            results.append({"name": t["name"], "ok": False, "message": "Your code raised an error before the tests ran: " + err})
            continue
        _, terr = __fde_exec(base + [("<test>", t["code"])])
        results.append({"name": t["name"], "ok": terr is None, "message": terr or "passed"})
    return json.dumps({"stdout": out, "error": err, "results": results})
`),!0);let c=[a,o,...s.map(e=>e.code)].join(`
`);try{await e.loadPackagesFromImports(c)}catch{}self.postMessage({id:t,type:`ready`});let l=e.globals.get(`__fde_main`),u=JSON.parse(l(JSON.stringify({kind:n,setup:a,code:o,tests:s})));l.destroy?.(),self.postMessage({id:t,type:`result`,...u})}catch(e){self.postMessage({id:t,type:`result`,stdout:``,error:String(e?.message||e),fatal:!0})}};