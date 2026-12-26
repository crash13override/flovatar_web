import { t as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t } from "./jsx-runtime-DGf0nAQJ.js";
// node_modules/ua-parser-js/dist/ua-parser.min.js
var n = /* @__PURE__ */ e(((e, t, n) => {
	var r;
	(function(n, i) {
		var a = "1.0.42", o = "", s = "function", c = "undefined", l = "object", u = "string", d = "major", f = "model", p = "name", m = "type", h = "vendor", g = "version", _ = "architecture", v = "console", y = "mobile", b = "tablet", x = "smarttv", S = "wearable", C = "embedded", w = "Amazon", T = "Apple", E = "ASUS", D = "BlackBerry", O = "Browser", k = "Chrome", ee = "Edge", A = "Firefox", j = "Google", te = "Honor", ne = "Huawei", re = "Lenovo", M = "LG", N = "Microsoft", P = "Motorola", F = "Nvidia", I = "OnePlus", L = "Opera", R = "OPPO", z = "Samsung", B = "Sharp", V = "Sony", H = "Xiaomi", U = "Zebra", W = "Facebook", ie = "Chromium OS", ae = "Mac OS", G = " Browser", oe = function(e, t) {
			var n = {};
			for (var r in e) n[r] = t[r] && t[r].length % 2 == 0 ? t[r].concat(e[r]) : e[r];
			return n;
		}, K = function(e) {
			for (var t = {}, n = 0; n < e.length; n++) t[e[n].toUpperCase()] = e[n];
			return t;
		}, se = function(e, t) {
			return typeof e == u && q(t).indexOf(q(e)) !== -1;
		}, q = function(e) {
			return e.toLowerCase();
		}, ce = function(e) {
			return typeof e == u ? e.replace(/[^\d\.]/g, o).split(".")[0] : i;
		}, J = function(e, t) {
			if (typeof e == u) return e = e.replace(/^\s\s*/, o), typeof t === c ? e : e.substring(0, 500);
		}, Y = function(e, t) {
			for (var n = 0, r, a, o, c, u, d; n < t.length && !u;) {
				var f = t[n], p = t[n + 1];
				for (r = a = 0; r < f.length && !u && f[r];) if (u = f[r++].exec(e), u) for (o = 0; o < p.length; o++) d = u[++a], c = p[o], typeof c == l && c.length > 0 ? c.length === 2 ? typeof c[1] == s ? this[c[0]] = c[1].call(this, d) : this[c[0]] = c[1] : c.length === 3 ? typeof c[1] === s && !(c[1].exec && c[1].test) ? this[c[0]] = d ? c[1].call(this, d, c[2]) : i : this[c[0]] = d ? d.replace(c[1], c[2]) : i : c.length === 4 && (this[c[0]] = d ? c[3].call(this, d.replace(c[1], c[2])) : i) : this[c] = d || i;
				n += 2;
			}
		}, X = function(e, t) {
			for (var n in t) if (typeof t[n] == l && t[n].length > 0) {
				for (var r = 0; r < t[n].length; r++) if (se(t[n][r], e)) return n === "?" ? i : n;
			} else if (se(t[n], e)) return n === "?" ? i : n;
			return t.hasOwnProperty("*") ? t["*"] : e;
		}, le = {
			"1.0": "/8",
			1.2: "/1",
			1.3: "/3",
			"2.0": "/412",
			"2.0.2": "/416",
			"2.0.3": "/417",
			"2.0.4": "/419",
			"?": "/"
		}, ue = {
			ME: "4.90",
			"NT 3.11": "NT3.51",
			"NT 4.0": "NT4.0",
			2e3: "NT 5.0",
			XP: ["NT 5.1", "NT 5.2"],
			Vista: "NT 6.0",
			7: "NT 6.1",
			8: "NT 6.2",
			8.1: "NT 6.3",
			10: ["NT 6.4", "NT 10.0"],
			RT: "ARM"
		}, de = {
			browser: [
				[/\b(?:crmo|crios)\/([\w\.]+)/i],
				[g, [p, "Chrome"]],
				[/edg(?:e|ios|a)?\/([\w\.]+)/i],
				[g, [p, "Edge"]],
				[
					/(opera mini)\/([-\w\.]+)/i,
					/(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
					/(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
				],
				[p, g],
				[/opios[\/ ]+([\w\.]+)/i],
				[g, [p, L + " Mini"]],
				[/\bop(?:rg)?x\/([\w\.]+)/i],
				[g, [p, L + " GX"]],
				[/\bopr\/([\w\.]+)/i],
				[g, [p, L]],
				[/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
				[g, [p, "Baidu"]],
				[/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
				[g, [p, "Maxthon"]],
				[
					/(kindle)\/([\w\.]+)/i,
					/(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,
					/(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,
					/(?:ms|\()(ie) ([\w\.]+)/i,
					/(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i,
					/(heytap|ovi|115)browser\/([\d\.]+)/i,
					/(weibo)__([\d\.]+)/i
				],
				[p, g],
				[/quark(?:pc)?\/([-\w\.]+)/i],
				[g, [p, "Quark"]],
				[/\bddg\/([\w\.]+)/i],
				[g, [p, "DuckDuckGo"]],
				[/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
				[g, [p, "UC" + O]],
				[
					/microm.+\bqbcore\/([\w\.]+)/i,
					/\bqbcore\/([\w\.]+).+microm/i,
					/micromessenger\/([\w\.]+)/i
				],
				[g, [p, "WeChat"]],
				[/konqueror\/([\w\.]+)/i],
				[g, [p, "Konqueror"]],
				[/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
				[g, [p, "IE"]],
				[/ya(?:search)?browser\/([\w\.]+)/i],
				[g, [p, "Yandex"]],
				[/slbrowser\/([\w\.]+)/i],
				[g, [p, "Smart Lenovo " + O]],
				[/(avast|avg)\/([\w\.]+)/i],
				[[
					p,
					/(.+)/,
					"$1 Secure " + O
				], g],
				[/\bfocus\/([\w\.]+)/i],
				[g, [p, A + " Focus"]],
				[/\bopt\/([\w\.]+)/i],
				[g, [p, L + " Touch"]],
				[/coc_coc\w+\/([\w\.]+)/i],
				[g, [p, "Coc Coc"]],
				[/dolfin\/([\w\.]+)/i],
				[g, [p, "Dolphin"]],
				[/coast\/([\w\.]+)/i],
				[g, [p, L + " Coast"]],
				[/miuibrowser\/([\w\.]+)/i],
				[g, [p, "MIUI" + G]],
				[/fxios\/([\w\.-]+)/i],
				[g, [p, A]],
				[/\bqihoobrowser\/?([\w\.]*)/i],
				[g, [p, "360"]],
				[/\b(qq)\/([\w\.]+)/i],
				[[
					p,
					/(.+)/,
					"$1Browser"
				], g],
				[/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
				[[
					p,
					/(.+)/,
					"$1" + G
				], g],
				[/samsungbrowser\/([\w\.]+)/i],
				[g, [p, z + " Internet"]],
				[/metasr[\/ ]?([\d\.]+)/i],
				[g, [p, "Sogou Explorer"]],
				[/(sogou)mo\w+\/([\d\.]+)/i],
				[[p, "Sogou Mobile"], g],
				[
					/(electron)\/([\w\.]+) safari/i,
					/(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
					/m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
				],
				[p, g],
				[/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
				[p],
				[/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
				[g, p],
				[/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
				[[p, W], g],
				[
					/(Klarna)\/([\w\.]+)/i,
					/(kakao(?:talk|story))[\/ ]([\w\.]+)/i,
					/(naver)\([^)]*?\b(\d+\.[\w\.]+)/i,
					/(daum)apps[\/ ]([\w\.]+)/i,
					/safari (line)\/([\w\.]+)/i,
					/\b(line)\/([\w\.]+)\/iab/i,
					/(alipay)client\/([\w\.]+)/i,
					/(twitter)(?:and| f.+e\/([\w\.]+))/i,
					/(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i
				],
				[p, g],
				[/\bgsa\/([\w\.]+) .*safari\//i],
				[g, [p, "GSA"]],
				[/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
				[g, [p, "TikTok"]],
				[/headlesschrome(?:\/([\w\.]+)| )/i],
				[g, [p, k + " Headless"]],
				[/ wv\).+(chrome)\/([\w\.]+)/i],
				[[p, k + " WebView"], g],
				[/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
				[g, [p, "Android " + O]],
				[/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
				[p, g],
				[/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
				[g, [p, "Mobile Safari"]],
				[/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
				[g, p],
				[/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
				[p, [
					g,
					X,
					le
				]],
				[/(webkit|khtml)\/([\w\.]+)/i],
				[p, g],
				[/(navigator|netscape\d?)\/([-\w\.]+)/i],
				[[p, "Netscape"], g],
				[/(wolvic|librewolf)\/([\w\.]+)/i],
				[p, g],
				[/mobile vr; rv:([\w\.]+)\).+firefox/i],
				[g, [p, A + " Reality"]],
				[
					/ekiohf.+(flow)\/([\w\.]+)/i,
					/(swiftfox)/i,
					/(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
					/(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i,
					/(firefox)\/([\w\.]+)/i,
					/(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i,
					/(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
					/\b(links) \(([\w\.]+)/i
				],
				[p, [
					g,
					/_/g,
					"."
				]],
				[/(cobalt)\/([\w\.]+)/i],
				[p, [
					g,
					/master.|lts./,
					""
				]]
			],
			cpu: [
				[/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
				[[_, "amd64"]],
				[/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
				[[_, "ia32"]],
				[/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
				[[_, "arm64"]],
				[/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
				[[_, "armhf"]],
				[/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
				[[_, "arm"]],
				[/((ppc|powerpc)(64)?)( mac|;|\))/i],
				[[
					_,
					/ower/,
					o,
					q
				]],
				[/ sun4\w[;\)]/i],
				[[_, "sparc"]],
				[/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
				[[_, q]]
			],
			device: [
				[/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
				[
					f,
					[h, z],
					[m, b]
				],
				[
					/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
					/samsung[- ]((?!sm-[lr])[-\w]+)/i,
					/sec-(sgh\w+)/i
				],
				[
					f,
					[h, z],
					[m, y]
				],
				[/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
				[
					f,
					[h, T],
					[m, y]
				],
				[
					/\((ipad);[-\w\),; ]+apple/i,
					/applecoremedia\/[\w\.]+ \((ipad)/i,
					/\b(ipad)\d\d?,\d\d?[;\]].+ios/i
				],
				[
					f,
					[h, T],
					[m, b]
				],
				[/(macintosh);/i],
				[f, [h, T]],
				[/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
				[
					f,
					[h, B],
					[m, y]
				],
				[/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
				[
					f,
					[h, te],
					[m, b]
				],
				[/honor([-\w ]+)[;\)]/i],
				[
					f,
					[h, te],
					[m, y]
				],
				[/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
				[
					f,
					[h, ne],
					[m, b]
				],
				[/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
				[
					f,
					[h, ne],
					[m, y]
				],
				[/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
				[
					[
						f,
						/_/g,
						" "
					],
					[h, H],
					[m, b]
				],
				[
					/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,
					/\b; (\w+) build\/hm\1/i,
					/\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,
					/\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,
					/oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,
					/\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i,
					/ ([\w ]+) miui\/v?\d/i
				],
				[
					[
						f,
						/_/g,
						" "
					],
					[h, H],
					[m, y]
				],
				[/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
				[
					f,
					[h, R],
					[m, y]
				],
				[/\b(opd2(\d{3}a?))(?: bui|\))/i],
				[
					f,
					[
						h,
						X,
						{
							OnePlus: [
								"304",
								"403",
								"203"
							],
							"*": R
						}
					],
					[m, b]
				],
				[/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
				[
					f,
					[h, "Vivo"],
					[m, y]
				],
				[/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
				[
					f,
					[h, "Realme"],
					[m, y]
				],
				[
					/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
					/\bmot(?:orola)?[- ](\w*)/i,
					/((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i
				],
				[
					f,
					[h, P],
					[m, y]
				],
				[/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
				[
					f,
					[h, P],
					[m, b]
				],
				[/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
				[
					f,
					[h, M],
					[m, b]
				],
				[
					/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
					/\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i,
					/\blg-?([\d\w]+) bui/i
				],
				[
					f,
					[h, M],
					[m, y]
				],
				[/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
				[
					f,
					[h, re],
					[m, b]
				],
				[/(nokia) (t[12][01])/i],
				[
					h,
					f,
					[m, b]
				],
				[/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
				[
					[
						f,
						/_/g,
						" "
					],
					[m, y],
					[h, "Nokia"]
				],
				[/(pixel (c|tablet))\b/i],
				[
					f,
					[h, j],
					[m, b]
				],
				[/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
				[
					f,
					[h, j],
					[m, y]
				],
				[/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
				[
					f,
					[h, V],
					[m, y]
				],
				[/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
				[
					[f, "Xperia Tablet"],
					[h, V],
					[m, b]
				],
				[/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
				[
					f,
					[h, I],
					[m, y]
				],
				[
					/(alexa)webm/i,
					/(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
					/(kf[a-z]+)( bui|\)).+silk\//i
				],
				[
					f,
					[h, w],
					[m, b]
				],
				[/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
				[
					[
						f,
						/(.+)/g,
						"Fire Phone $1"
					],
					[h, w],
					[m, y]
				],
				[/(playbook);[-\w\),; ]+(rim)/i],
				[
					f,
					h,
					[m, b]
				],
				[/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
				[
					f,
					[h, D],
					[m, y]
				],
				[/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
				[
					f,
					[h, E],
					[m, b]
				],
				[/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
				[
					f,
					[h, E],
					[m, y]
				],
				[/(nexus 9)/i],
				[
					f,
					[h, "HTC"],
					[m, b]
				],
				[
					/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
					/(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
					/(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i
				],
				[
					h,
					[
						f,
						/_/g,
						" "
					],
					[m, y]
				],
				[/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
				[
					f,
					[h, "TCL"],
					[m, b]
				],
				[/(itel) ((\w+))/i],
				[
					[h, q],
					f,
					[
						m,
						X,
						{
							tablet: ["p10001l", "w7001"],
							"*": "mobile"
						}
					]
				],
				[/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
				[
					f,
					[h, "Acer"],
					[m, b]
				],
				[/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
				[
					f,
					[h, "Meizu"],
					[m, y]
				],
				[/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
				[
					f,
					[h, "Ulefone"],
					[m, y]
				],
				[/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
				[
					f,
					[h, "Energizer"],
					[m, y]
				],
				[/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
				[
					f,
					[h, "Cat"],
					[m, y]
				],
				[/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
				[
					f,
					[h, "Smartfren"],
					[m, y]
				],
				[/droid.+; (a(?:015|06[35]|142p?))/i],
				[
					f,
					[h, "Nothing"],
					[m, y]
				],
				[/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d[\w ]*)( b|\))/i],
				[
					f,
					[h, "Archos"],
					[m, b]
				],
				[/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
				[
					f,
					[h, "Archos"],
					[m, y]
				],
				[/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
				[
					h,
					f,
					[m, b]
				],
				[
					/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i,
					/; (hmd|imo) ([\w ]+?)(?: bui|\))/i,
					/(hp) ([\w ]+\w)/i,
					/(microsoft); (lumia[\w ]+)/i,
					/(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i,
					/(oppo) ?([\w ]+) bui/i
				],
				[
					h,
					f,
					[m, y]
				],
				[
					/(kobo)\s(ereader|touch)/i,
					/(hp).+(touchpad(?!.+tablet)|tablet)/i,
					/(kindle)\/([\w\.]+)/i,
					/(nook)[\w ]+build\/(\w+)/i,
					/(dell) (strea[kpr\d ]*[\dko])/i,
					/(le[- ]+pan)[- ]+(\w{1,9}) bui/i,
					/(trinity)[- ]*(t\d{3}) bui/i,
					/(gigaset)[- ]+(q\w{1,9}) bui/i,
					/(vodafone) ([\w ]+)(?:\)| bui)/i
				],
				[
					h,
					f,
					[m, b]
				],
				[/(surface duo)/i],
				[
					f,
					[h, N],
					[m, b]
				],
				[/droid [\d\.]+; (fp\du?)(?: b|\))/i],
				[
					f,
					[h, "Fairphone"],
					[m, y]
				],
				[/(u304aa)/i],
				[
					f,
					[h, "AT&T"],
					[m, y]
				],
				[/\bsie-(\w*)/i],
				[
					f,
					[h, "Siemens"],
					[m, y]
				],
				[/\b(rct\w+) b/i],
				[
					f,
					[h, "RCA"],
					[m, b]
				],
				[/\b(venue[\d ]{2,7}) b/i],
				[
					f,
					[h, "Dell"],
					[m, b]
				],
				[/\b(q(?:mv|ta)\w+) b/i],
				[
					f,
					[h, "Verizon"],
					[m, b]
				],
				[/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
				[
					f,
					[h, "Barnes & Noble"],
					[m, b]
				],
				[/\b(tm\d{3}\w+) b/i],
				[
					f,
					[h, "NuVision"],
					[m, b]
				],
				[/\b(k88) b/i],
				[
					f,
					[h, "ZTE"],
					[m, b]
				],
				[/\b(nx\d{3}j) b/i],
				[
					f,
					[h, "ZTE"],
					[m, y]
				],
				[/\b(gen\d{3}) b.+49h/i],
				[
					f,
					[h, "Swiss"],
					[m, y]
				],
				[/\b(zur\d{3}) b/i],
				[
					f,
					[h, "Swiss"],
					[m, b]
				],
				[/\b((zeki)?tb.*\b) b/i],
				[
					f,
					[h, "Zeki"],
					[m, b]
				],
				[/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
				[
					[h, "Dragon Touch"],
					f,
					[m, b]
				],
				[/\b(ns-?\w{0,9}) b/i],
				[
					f,
					[h, "Insignia"],
					[m, b]
				],
				[/\b((nxa|next)-?\w{0,9}) b/i],
				[
					f,
					[h, "NextBook"],
					[m, b]
				],
				[/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
				[
					[h, "Voice"],
					f,
					[m, y]
				],
				[/\b(lvtel\-)?(v1[12]) b/i],
				[
					[h, "LvTel"],
					f,
					[m, y]
				],
				[/\b(ph-1) /i],
				[
					f,
					[h, "Essential"],
					[m, y]
				],
				[/\b(v(100md|700na|7011|917g).*\b) b/i],
				[
					f,
					[h, "Envizen"],
					[m, b]
				],
				[/\b(trio[-\w\. ]+) b/i],
				[
					f,
					[h, "MachSpeed"],
					[m, b]
				],
				[/\btu_(1491) b/i],
				[
					f,
					[h, "Rotor"],
					[m, b]
				],
				[/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
				[
					f,
					[h, F],
					[m, b]
				],
				[/(sprint) (\w+)/i],
				[
					h,
					f,
					[m, y]
				],
				[/(kin\.[onetw]{3})/i],
				[
					[
						f,
						/\./g,
						" "
					],
					[h, N],
					[m, y]
				],
				[/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
				[
					f,
					[h, U],
					[m, b]
				],
				[/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
				[
					f,
					[h, U],
					[m, y]
				],
				[/smart-tv.+(samsung)/i],
				[h, [m, x]],
				[/hbbtv.+maple;(\d+)/i],
				[
					[
						f,
						/^/,
						"SmartTV"
					],
					[h, z],
					[m, x]
				],
				[/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
				[[h, M], [m, x]],
				[/(apple) ?tv/i],
				[
					h,
					[f, T + " TV"],
					[m, x]
				],
				[/crkey/i],
				[
					[f, k + "cast"],
					[h, j],
					[m, x]
				],
				[/droid.+aft(\w+)( bui|\))/i],
				[
					f,
					[h, w],
					[m, x]
				],
				[/(shield \w+ tv)/i],
				[
					f,
					[h, F],
					[m, x]
				],
				[/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
				[
					f,
					[h, B],
					[m, x]
				],
				[/(bravia[\w ]+)( bui|\))/i],
				[
					f,
					[h, V],
					[m, x]
				],
				[/(mi(tv|box)-?\w+) bui/i],
				[
					f,
					[h, H],
					[m, x]
				],
				[/Hbbtv.*(technisat) (.*);/i],
				[
					h,
					f,
					[m, x]
				],
				[/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
				[
					[h, J],
					[f, J],
					[m, x]
				],
				[/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
				[f, [m, x]],
				[/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
				[[m, x]],
				[/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
				[
					h,
					f,
					[m, v]
				],
				[/droid.+; (shield)( bui|\))/i],
				[
					f,
					[h, F],
					[m, v]
				],
				[/(playstation \w+)/i],
				[
					f,
					[h, V],
					[m, v]
				],
				[/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
				[
					f,
					[h, N],
					[m, v]
				],
				[/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
				[
					f,
					[h, z],
					[m, S]
				],
				[/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
				[
					h,
					f,
					[m, S]
				],
				[/(ow(?:19|20)?we?[1-3]{1,3})/i],
				[
					f,
					[h, R],
					[m, S]
				],
				[/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
				[
					f,
					[h, T],
					[m, S]
				],
				[/(opwwe\d{3})/i],
				[
					f,
					[h, I],
					[m, S]
				],
				[/(moto 360)/i],
				[
					f,
					[h, P],
					[m, S]
				],
				[/(smartwatch 3)/i],
				[
					f,
					[h, V],
					[m, S]
				],
				[/(g watch r)/i],
				[
					f,
					[h, M],
					[m, S]
				],
				[/droid.+; (wt63?0{2,3})\)/i],
				[
					f,
					[h, U],
					[m, S]
				],
				[/droid.+; (glass) \d/i],
				[
					f,
					[h, j],
					[m, S]
				],
				[/(pico) (4|neo3(?: link|pro)?)/i],
				[
					h,
					f,
					[m, S]
				],
				[/; (quest( \d| pro)?)/i],
				[
					f,
					[h, W],
					[m, S]
				],
				[/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
				[h, [m, C]],
				[/(aeobc)\b/i],
				[
					f,
					[h, w],
					[m, C]
				],
				[/(homepod).+mac os/i],
				[
					f,
					[h, T],
					[m, C]
				],
				[/windows iot/i],
				[[m, C]],
				[/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
				[f, [m, y]],
				[/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
				[f, [m, b]],
				[/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
				[[m, b]],
				[/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
				[[m, y]],
				[/droid .+?; ([\w\. -]+)( bui|\))/i],
				[f, [h, "Generic"]]
			],
			engine: [
				[/windows.+ edge\/([\w\.]+)/i],
				[g, [p, ee + "HTML"]],
				[/(arkweb)\/([\w\.]+)/i],
				[p, g],
				[/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
				[g, [p, "Blink"]],
				[
					/(presto)\/([\w\.]+)/i,
					/(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i,
					/ekioh(flow)\/([\w\.]+)/i,
					/(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,
					/(icab)[\/ ]([23]\.[\d\.]+)/i,
					/\b(libweb)/i
				],
				[p, g],
				[/ladybird\//i],
				[[p, "LibWeb"]],
				[/rv\:([\w\.]{1,9})\b.+(gecko)/i],
				[g, p]
			],
			os: [
				[/microsoft (windows) (vista|xp)/i],
				[p, g],
				[/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
				[p, [
					g,
					X,
					ue
				]],
				[
					/windows nt 6\.2; (arm)/i,
					/windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i,
					/(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i
				],
				[[
					g,
					X,
					ue
				], [p, "Windows"]],
				[
					/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
					/(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
					/cfnetwork\/.+darwin/i
				],
				[[
					g,
					/_/g,
					"."
				], [p, "iOS"]],
				[/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
				[[p, ae], [
					g,
					/_/g,
					"."
				]],
				[/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
				[g, p],
				[/(ubuntu) ([\w\.]+) like android/i],
				[[
					p,
					/(.+)/,
					"$1 Touch"
				], g],
				[/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
				[p, g],
				[/\(bb(10);/i],
				[g, [p, D]],
				[/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
				[g, [p, "Symbian"]],
				[/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
				[g, [p, A + " OS"]],
				[/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
				[g, [p, "webOS"]],
				[/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
				[g, [p, "watchOS"]],
				[/crkey\/([\d\.]+)/i],
				[g, [p, k + "cast"]],
				[/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
				[[p, ie], g],
				[
					/panasonic;(viera)/i,
					/(netrange)mmh/i,
					/(nettv)\/(\d+\.[\w\.]+)/i,
					/(nintendo|playstation) ([wids345portablevuch]+)/i,
					/(xbox); +xbox ([^\);]+)/i,
					/\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,
					/(mint)[\/\(\) ]?(\w*)/i,
					/(mageia|vectorlinux)[; ]/i,
					/([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
					/(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i,
					/(gnu) ?([\w\.]*)/i,
					/\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,
					/(haiku) (\w+)/i
				],
				[p, g],
				[/(sunos) ?([\w\.\d]*)/i],
				[[p, "Solaris"], g],
				[
					/((?:open)?solaris)[-\/ ]?([\w\.]*)/i,
					/(aix) ((\d)(?=\.|\)| )[\w\.])*/i,
					/\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i,
					/(unix) ?([\w\.]*)/i
				],
				[p, g]
			]
		}, Z = function(e, t) {
			if (typeof e == l && (t = e, e = i), !(this instanceof Z)) return new Z(e, t).getResult();
			var r = typeof n !== c && n.navigator ? n.navigator : i, a = e || (r && r.userAgent ? r.userAgent : o), v = r && r.userAgentData ? r.userAgentData : i, x = t ? oe(de, t) : de, S = r && r.userAgent == a;
			return this.getBrowser = function() {
				var e = {};
				return e[p] = i, e[g] = i, Y.call(e, a, x.browser), e[d] = ce(e[g]), S && r && r.brave && typeof r.brave.isBrave == s && (e[p] = "Brave"), e;
			}, this.getCPU = function() {
				var e = {};
				return e[_] = i, Y.call(e, a, x.cpu), e;
			}, this.getDevice = function() {
				var e = {};
				return e[h] = i, e[f] = i, e[m] = i, Y.call(e, a, x.device), S && !e[m] && v && v.mobile && (e[m] = y), S && e[f] == "Macintosh" && r && typeof r.standalone !== c && r.maxTouchPoints && r.maxTouchPoints > 2 && (e[f] = "iPad", e[m] = b), e;
			}, this.getEngine = function() {
				var e = {};
				return e[p] = i, e[g] = i, Y.call(e, a, x.engine), e;
			}, this.getOS = function() {
				var e = {};
				return e[p] = i, e[g] = i, Y.call(e, a, x.os), S && !e[p] && v && v.platform && v.platform != "Unknown" && (e[p] = v.platform.replace(/chrome os/i, ie).replace(/macos/i, ae)), e;
			}, this.getResult = function() {
				return {
					ua: this.getUA(),
					browser: this.getBrowser(),
					engine: this.getEngine(),
					os: this.getOS(),
					device: this.getDevice(),
					cpu: this.getCPU()
				};
			}, this.getUA = function() {
				return a;
			}, this.setUA = function(e) {
				return a = typeof e == u && e.length > 500 ? J(e, 500) : e, this;
			}, this.setUA(a), this;
		};
		Z.VERSION = a, Z.BROWSER = K([
			p,
			g,
			d
		]), Z.CPU = K([_]), Z.DEVICE = K([
			f,
			h,
			m,
			v,
			y,
			x,
			b,
			S,
			C
		]), Z.ENGINE = Z.OS = K([p, g]), typeof e === c ? typeof r === s && r.amd ? r(function() {
			return Z;
		}) : typeof n !== c && (n.UAParser = Z) : (typeof t !== c && t.exports && (e = t.exports = Z), e.UAParser = Z);
		var Q = typeof n !== c && (n.jQuery || n.Zepto);
		if (Q && !Q.ua) {
			var $ = new Z();
			Q.ua = $.getResult(), Q.ua.get = function() {
				return $.getUA();
			}, Q.ua.set = function(e) {
				$.setUA(e);
				var t = $.getResult();
				for (var n in t) Q.ua[n] = t[n];
			};
		}
	})(typeof window == "object" ? window : n);
})), r = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	function r(e) {
		return e && typeof e == "object" && "default" in e ? e.default : e;
	}
	r(t());
	var i = new (n())(), a = i.getBrowser();
	i.getCPU();
	var o = i.getDevice(), s = i.getEngine(), c = i.getOS(), l = i.getUA(), u = {
		Mobile: "mobile",
		Tablet: "tablet",
		SmartTv: "smarttv",
		Console: "console",
		Wearable: "wearable",
		Embedded: "embedded",
		Browser: void 0
	}, d = {
		Chrome: "Chrome",
		Firefox: "Firefox",
		Opera: "Opera",
		Yandex: "Yandex",
		Safari: "Safari",
		InternetExplorer: "Internet Explorer",
		Edge: "Edge",
		Chromium: "Chromium",
		Ie: "IE",
		MobileSafari: "Mobile Safari",
		EdgeChromium: "Edge Chromium",
		MIUI: "MIUI Browser",
		SamsungBrowser: "Samsung Browser"
	}, f = {
		IOS: "iOS",
		Android: "Android",
		WindowsPhone: "Windows Phone",
		Windows: "Windows",
		MAC_OS: "Mac OS"
	}, p = function(e) {
		var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "none";
		return e || t;
	}, m = function() {
		return typeof window < "u" && (window.navigator || navigator) ? window.navigator || navigator : !1;
	}, h = function(e) {
		var t = m();
		return t && t.platform && (t.platform.indexOf(e) !== -1 || t.platform === "MacIntel" && t.maxTouchPoints > 1 && !window.MSStream);
	}, g = function(e) {
		return e.type === u.Mobile;
	}, _ = function(e) {
		return e.type === u.Tablet;
	}, v = function(e) {
		var t = e.type;
		return t === u.Mobile || t === u.Tablet;
	}, y = function(e) {
		return e.type === u.SmartTv;
	}, b = function(e) {
		return e.type === u.Browser;
	}, x = function(e) {
		return e.type === u.Wearable;
	}, S = function(e) {
		return e.type === u.Console;
	}, C = function(e) {
		return e.type === u.Embedded;
	}, w = function(e) {
		return p(e.vendor);
	}, T = function(e) {
		return p(e.model);
	}, E = function(e) {
		return p(e.type, "browser");
	}, D = function(e) {
		return e.name === f.Android;
	}, O = function(e) {
		return e.name === f.Windows;
	}, k = function(e) {
		return e.name === f.MAC_OS;
	}, ee = function(e) {
		return e.name === f.WindowsPhone;
	}, A = function(e) {
		return e.name === f.IOS;
	}, j = function(e) {
		return p(e.version);
	}, te = function(e) {
		return p(e.name);
	}, ne = function(e) {
		return e.name === d.Chrome;
	}, re = function(e) {
		return e.name === d.Firefox;
	}, M = function(e) {
		return e.name === d.Chromium;
	}, N = function(e) {
		return e.name === d.Edge;
	}, P = function(e) {
		return e.name === d.Yandex;
	}, F = function(e) {
		var t = e.name;
		return t === d.Safari || t === d.MobileSafari;
	}, I = function(e) {
		return e.name === d.MobileSafari;
	}, L = function(e) {
		return e.name === d.Opera;
	}, R = function(e) {
		var t = e.name;
		return t === d.InternetExplorer || t === d.Ie;
	}, z = function(e) {
		return e.name === d.MIUI;
	}, B = function(e) {
		return e.name === d.SamsungBrowser;
	}, V = function(e) {
		return p(e.version);
	}, H = function(e) {
		return p(e.major);
	}, U = function(e) {
		return p(e.name);
	}, W = function(e) {
		return p(e.name);
	}, ie = function(e) {
		return p(e.version);
	}, ae = function() {
		var e = m(), t = e && e.userAgent && e.userAgent.toLowerCase();
		return typeof t == "string" && /electron/.test(t);
	}, G = function(e) {
		return typeof e == "string" && e.indexOf("Edg/") !== -1;
	}, oe = function() {
		var e = m();
		return e && (/iPad|iPhone|iPod/.test(e.platform) || e.platform === "MacIntel" && e.maxTouchPoints > 1) && !window.MSStream;
	}, K = function() {
		return h("iPad");
	}, se = function() {
		return h("iPhone");
	}, q = function() {
		return h("iPod");
	}, ce = function(e) {
		return p(e);
	};
	y(o), S(o), x(o), C(o), I(a) || K(), M(a);
	var J = v(o) || K();
	g(o), _(o) || K(), b(o), b(o);
	var Y = D(c);
	ee(c);
	var X = A(c) || K();
	ne(a);
	var le = re(a), ue = F(a);
	L(a), R(a), j(c), te(c), V(a), H(a), U(a), w(o), T(o), W(s), ie(s), ce(l), N(a) || G(l), P(a), E(o), oe(), K(), se(), q(), ae(), G(l), N(a) && G(l), O(c), k(c), z(a), B(a), e.isAndroid = Y, e.isFirefox = le, e.isIOS = X, e.isMobile = J, e.isSafari = ue;
}));
export { r as t };
