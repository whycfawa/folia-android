//#region \0folia-web-package
var _folia_web_package_default = {
	"manifest": {
		"folium": 2,
		"id": "folium-netease",
		"name": "网易云音乐",
		"version": "1.0.0",
		"folia": ">=0.8.2",
		"author": "irtrdr",
		"description": "网易云音乐音源：扫码登录、搜索、播放、逐字歌词、曲库、云盘、听歌排行、每日推荐与私人 FM（带模式与场景）、探索页、歌单改动与听歌上报。桌面端经 main 入口工作线程里内嵌的 NeteaseCloudMusicApi Enhanced 请求，网页版发到部署者配置的 API 地址。在不带网易云的 Folia 上接管 netease 音源，沿用原来的登录。非官方第三方模组，取自 Folia 57964ac29，与 Folia 官方无关。",
		"client": "client.mjs",
		"main": "index.cjs",
		"locales": "locales",
		"sources": [{
			"id": "netease",
			"name": {
				"zh-CN": "网易云音乐",
				"en": "NetEase Cloud Music",
				"in": "NetEase Cloud Music",
				"vi": "NetEase Cloud Music"
			},
			"requires": [
				"search@1",
				"songs@1",
				"playback.audio@1",
				"reports@1",
				"lyrics@1",
				"auth@1",
				"library@1",
				"catalog@1",
				"explore@1",
				"recommendations@1",
				"mutations@1",
				"covers@1",
				"raw@1"
			],
			"keepForMatching": true,
			"claims": { "id": "netease" }
		}],
		"repository": "https://github.com/irtrdr/folium-netease",
		"bugs": "https://github.com/irtrdr/folium-netease/issues"
	},
	"locales": {
		"en": {
			"name": {
				"short": "NetEase",
				"lyrics": "NetEase Cloud Music"
			},
			"login": {
				"title": "Scan with Netease App",
				"note": "Open Netease Music App > Discover > Scan QR"
			},
			"status": {
				"startupFailed": "NetEase API failed to start. Some online features are unavailable.",
				"startupFailedDetail": "NetEase API failed to start, so some online features are unavailable: {{reason}}"
			},
			"explore": {
				"similar": "Similar to {{name}}",
				"dailySongs": "Daily Recommendations",
				"dailyPlaylists": "Daily playlists for you",
				"charts": "Charts",
				"newSongs": "New songs",
				"newAlbums": "New albums",
				"hotPlaylists": "Popular playlists"
			},
			"cloud": {
				"name": "Cloud Drive",
				"description": "NetEase Cloud Music Drive"
			},
			"fm": {
				"mode": {
					"DEFAULT": "Default",
					"FAMILIAR": "Familiar",
					"EXPLORE": "Explore",
					"SCENE_RCMD": "Scene",
					"PUZZLE_MODE_RCMD": "Puzzle"
				},
				"category": {
					"mode": "Mode",
					"mood": "Mood",
					"activity": "Moment",
					"genre": "Genre",
					"language": "Language"
				},
				"scene": {
					"NIGHT_EMO": "Melancholy",
					"CURE": "Healing",
					"CHEERFUL": "Cheerful",
					"LYRICAL": "Lyrical",
					"INSPIRATIONAL": "Inspirational",
					"RELAX": "Relax",
					"SWEET": "Love Songs",
					"EXERCISE": "Workout",
					"FOCUS": "Focus",
					"SLEEP_HELP": "Sleep",
					"TAKE_SHOWER": "Shower",
					"COMMUTE": "Commute",
					"COFFEE_SHOP": "Coffee Shop",
					"GAMES": "Gaming",
					"DANCE": "Dance",
					"RAINY": "Rainy Day",
					"RHYTHM_BLUES": "R&B",
					"RAP": "Rap",
					"K_POP": "K-Pop",
					"ELECTRONIC": "Electronic",
					"ROCK": "Rock",
					"FOLK": "Folk",
					"GUDIAN": "Classical",
					"JAZZ": "Jazz",
					"BLUE": "Blues",
					"PUNK": "Funk",
					"COUNTRY": "Country",
					"LIGHT": "Light Music",
					"GUOFENG": "Guofeng",
					"MANYAO": "Slow DJ",
					"MUSICAL": "Musical",
					"ACG": "ACG",
					"JINGDIAN": "Classics",
					"ORIGINAL_MUSICIAL": "Indie Original",
					"YINGSHI": "Soundtrack",
					"CHINESE": "Mandarin",
					"ENGLISH": "Western",
					"YUEYU": "Cantonese",
					"JAPANESE": "Japanese",
					"FRANCH": "French",
					"LATIN": "Latin",
					"GLOBAL": "Global"
				}
			},
			"listeningRank": {
				"week": "Listening ranking · Last week",
				"all": "Listening ranking · All time",
				"description": "Songs ranked by this account's listening on the platform"
			}
		},
		"in": {
			"name": {
				"short": "NetEase",
				"lyrics": "NetEase Cloud Music"
			},
			"login": {
				"title": "Pindai dengan Aplikasi Netease",
				"note": "Buka Aplikasi Netease Music > Discover > Pindai QR"
			},
			"status": {
				"startupFailed": "API NetEase gagal dijalankan. Beberapa fitur online tidak tersedia.",
				"startupFailedDetail": "API NetEase gagal dijalankan, sebagian fitur online tidak tersedia: {{reason}}"
			},
			"explore": {
				"similar": "Mirip dengan {{name}}",
				"dailySongs": "Rekomendasi Harian",
				"dailyPlaylists": "Playlist harian untuk Anda",
				"charts": "Tangga lagu",
				"newSongs": "Lagu baru",
				"newAlbums": "Album baru",
				"hotPlaylists": "Playlist populer"
			},
			"cloud": {
				"name": "Cloud Drive",
				"description": "NetEase Cloud Music Drive"
			},
			"fm": {
				"mode": {
					"DEFAULT": "Bawaan",
					"FAMILIAR": "Familier",
					"EXPLORE": "Jelajah",
					"SCENE_RCMD": "Suasana",
					"PUZZLE_MODE_RCMD": "Puzzle"
				},
				"category": {
					"mode": "Mode",
					"mood": "Suasana Hati",
					"activity": "Momen",
					"genre": "Genre",
					"language": "Bahasa"
				},
				"scene": {
					"NIGHT_EMO": "Melankolis",
					"CURE": "Penyembuh",
					"CHEERFUL": "Ceria",
					"LYRICAL": "Liris",
					"INSPIRATIONAL": "Inspiratif",
					"RELAX": "Santai",
					"SWEET": "Lagu Cinta",
					"EXERCISE": "Olahraga",
					"FOCUS": "Fokus",
					"SLEEP_HELP": "Tidur",
					"TAKE_SHOWER": "Mandi",
					"COMMUTE": "Perjalanan",
					"COFFEE_SHOP": "Kedai Kopi",
					"GAMES": "Gim",
					"DANCE": "Dansa",
					"RAINY": "Hari Hujan",
					"RHYTHM_BLUES": "R&B",
					"RAP": "Rap",
					"K_POP": "K-Pop",
					"ELECTRONIC": "Elektronik",
					"ROCK": "Rock",
					"FOLK": "Folk",
					"GUDIAN": "Klasik",
					"JAZZ": "Jazz",
					"BLUE": "Blues",
					"PUNK": "Funk",
					"COUNTRY": "Country",
					"LIGHT": "Musik Ringan",
					"GUOFENG": "Guofeng",
					"MANYAO": "DJ Lambat",
					"MUSICAL": "Musikal",
					"ACG": "ACG",
					"JINGDIAN": "Klasik Lawas",
					"ORIGINAL_MUSICIAL": "Karya Orisinal",
					"YINGSHI": "Soundtrack",
					"CHINESE": "Mandarin",
					"ENGLISH": "Barat",
					"YUEYU": "Kanton",
					"JAPANESE": "Jepang",
					"FRANCH": "Prancis",
					"LATIN": "Latin",
					"GLOBAL": "Global"
				}
			},
			"listeningRank": {
				"week": "Peringkat dengar · Minggu terakhir",
				"all": "Peringkat dengar · Sepanjang waktu",
				"description": "Lagu yang diurutkan menurut riwayat dengar akun ini di platform"
			}
		},
		"vi": {
			"name": {
				"short": "NetEase",
				"lyrics": "NetEase Cloud Music"
			},
			"login": {
				"title": "Quét bằng ứng dụng Netease",
				"note": "Mở ứng dụng Netease Music > Khám phá > Quét mã QR"
			},
			"status": {
				"startupFailed": "Khởi động NetEase API thất bại. Một số tính năng trực tuyến không khả dụng.",
				"startupFailedDetail": "Khởi động NetEase API thất bại, một số tính năng trực tuyến không khả dụng: {{reason}}"
			},
			"explore": {
				"similar": "Tương tự với «{{name}}»",
				"dailySongs": "Gợi ý hàng ngày",
				"dailyPlaylists": "Danh sách phát đề xuất hàng ngày",
				"charts": "Bảng xếp hạng",
				"newSongs": "Bài hát mới",
				"newAlbums": "Album mới",
				"hotPlaylists": "Danh sách phát thịnh hành"
			},
			"cloud": {
				"name": "Ổ đĩa đám mây",
				"description": "Ổ đĩa NetEase Cloud Music"
			},
			"fm": {
				"mode": {
					"DEFAULT": "Mặc định",
					"FAMILIAR": "Quen thuộc",
					"EXPLORE": "Khám phá",
					"SCENE_RCMD": "Bối cảnh",
					"PUZZLE_MODE_RCMD": "Phối ghép"
				},
				"category": {
					"mode": "Chế độ",
					"mood": "Tâm trạng",
					"activity": "Khoảnh khắc",
					"genre": "Thể loại",
					"language": "Ngôn ngữ"
				},
				"scene": {
					"NIGHT_EMO": "Melancholy",
					"CURE": "Healing",
					"CHEERFUL": "Cheerful",
					"LYRICAL": "Lyrical",
					"INSPIRATIONAL": "Inspirational",
					"RELAX": "Relax",
					"SWEET": "Tình ca",
					"EXERCISE": "Workout",
					"FOCUS": "Focus",
					"SLEEP_HELP": "Sleep",
					"TAKE_SHOWER": "Shower",
					"COMMUTE": "Commute",
					"COFFEE_SHOP": "Quán cà phê",
					"GAMES": "Gaming",
					"DANCE": "Dance",
					"RAINY": "Ngày mưa",
					"RHYTHM_BLUES": "R&B",
					"RAP": "Rap",
					"K_POP": "K-Pop",
					"ELECTRONIC": "Electronic",
					"ROCK": "Rock",
					"FOLK": "Folk",
					"GUDIAN": "Classical",
					"JAZZ": "Jazz",
					"BLUE": "Blues",
					"PUNK": "Funk",
					"COUNTRY": "Country",
					"LIGHT": "Nhạc nhẹ",
					"GUOFENG": "Guofeng",
					"MANYAO": "Slow DJ",
					"MUSICAL": "Musical",
					"ACG": "ACG",
					"JINGDIAN": "Classics",
					"ORIGINAL_MUSICIAL": "Sáng tác độc lập",
					"YINGSHI": "Soundtrack",
					"CHINESE": "Mandarin",
					"ENGLISH": "Western",
					"YUEYU": "Cantonese",
					"JAPANESE": "Japanese",
					"FRANCH": "French",
					"LATIN": "Latin",
					"GLOBAL": "Global"
				}
			},
			"listeningRank": {
				"week": "Xếp hạng nghe · Tuần qua",
				"all": "Xếp hạng nghe · Mọi lúc",
				"description": "Bài hát xếp theo lịch sử nghe của tài khoản này trên nền tảng"
			}
		},
		"zh-CN": {
			"name": {
				"short": "网易云",
				"lyrics": "网易云音乐"
			},
			"login": {
				"title": "使用网易云APP扫码",
				"note": "打开网易云音乐APP > 发现 > 扫一扫"
			},
			"status": {
				"startupFailed": "网易云接口启动失败，部分在线功能不可用",
				"startupFailedDetail": "网易云接口启动失败，部分在线功能不可用：{{reason}}"
			},
			"explore": {
				"similar": "与《{{name}}》相似",
				"dailySongs": "每日推荐",
				"dailyPlaylists": "每日推荐歌单",
				"charts": "排行榜",
				"newSongs": "新歌速递",
				"newAlbums": "新碟上架",
				"hotPlaylists": "热门歌单"
			},
			"cloud": {
				"name": "云盘",
				"description": "网易云音乐云盘"
			},
			"fm": {
				"mode": {
					"DEFAULT": "默认",
					"FAMILIAR": "熟悉",
					"EXPLORE": "探索",
					"SCENE_RCMD": "场景",
					"PUZZLE_MODE_RCMD": "拼图"
				},
				"category": {
					"mode": "模式",
					"mood": "情绪",
					"activity": "场景",
					"genre": "曲风",
					"language": "语种"
				},
				"scene": {
					"NIGHT_EMO": "伤感",
					"CURE": "治愈",
					"CHEERFUL": "欢快",
					"LYRICAL": "抒情",
					"INSPIRATIONAL": "励志",
					"RELAX": "放松",
					"SWEET": "情歌",
					"EXERCISE": "运动",
					"FOCUS": "专注",
					"SLEEP_HELP": "助眠",
					"TAKE_SHOWER": "洗澡",
					"COMMUTE": "出行",
					"COFFEE_SHOP": "咖啡馆",
					"GAMES": "游戏",
					"DANCE": "舞蹈",
					"RAINY": "雨天",
					"RHYTHM_BLUES": "R&B",
					"RAP": "说唱",
					"K_POP": "K-Pop",
					"ELECTRONIC": "电音",
					"ROCK": "摇滚",
					"FOLK": "民谣",
					"GUDIAN": "古典",
					"JAZZ": "爵士",
					"BLUE": "蓝调",
					"PUNK": "放克",
					"COUNTRY": "乡村乐",
					"LIGHT": "轻音乐",
					"GUOFENG": "国风",
					"MANYAO": "慢摇DJ",
					"MUSICAL": "音乐剧",
					"ACG": "二次元",
					"JINGDIAN": "经典",
					"ORIGINAL_MUSICIAL": "宝藏原创",
					"YINGSHI": "影视",
					"CHINESE": "华语",
					"ENGLISH": "欧美",
					"YUEYU": "粤语",
					"JAPANESE": "日语",
					"FRANCH": "法语",
					"LATIN": "拉丁",
					"GLOBAL": "全球"
				}
			},
			"listeningRank": {
				"week": "听歌排行 · 最近一周",
				"all": "听歌排行 · 所有时间",
				"description": "按这个账号在平台上的收听记录排出的歌"
			}
		},
		"zh-TW": {
			"name": {
				"short": "網易雲",
				"lyrics": "網易雲音樂"
			},
			"login": {
				"title": "使用網易雲APP掃碼",
				"note": "開啟網易雲音樂APP > 發現 > 掃一掃"
			},
			"status": {
				"startupFailed": "網易雲介面啟動失敗，部分線上功能不可用",
				"startupFailedDetail": "網易雲介面啟動失敗，部分線上功能不可用：{{reason}}"
			},
			"explore": {
				"similar": "與《{{name}}》相似",
				"dailySongs": "每日推薦",
				"dailyPlaylists": "每日推薦歌單",
				"charts": "排行榜",
				"newSongs": "新歌速遞",
				"newAlbums": "新碟上架",
				"hotPlaylists": "熱門歌單"
			},
			"cloud": {
				"name": "雲盤",
				"description": "網易雲音樂雲盤"
			},
			"fm": {
				"mode": {
					"DEFAULT": "預設",
					"FAMILIAR": "熟悉",
					"EXPLORE": "探索",
					"SCENE_RCMD": "場景",
					"PUZZLE_MODE_RCMD": "拼圖"
				},
				"category": {
					"mode": "模式",
					"mood": "情緒",
					"activity": "場景",
					"genre": "曲風",
					"language": "語種"
				},
				"scene": {
					"NIGHT_EMO": "傷感",
					"CURE": "治癒",
					"CHEERFUL": "歡快",
					"LYRICAL": "抒情",
					"INSPIRATIONAL": "勵志",
					"RELAX": "放鬆",
					"SWEET": "情歌",
					"EXERCISE": "運動",
					"FOCUS": "專注",
					"SLEEP_HELP": "助眠",
					"TAKE_SHOWER": "洗澡",
					"COMMUTE": "出行",
					"COFFEE_SHOP": "咖啡館",
					"GAMES": "遊戲",
					"DANCE": "舞蹈",
					"RAINY": "雨天",
					"RHYTHM_BLUES": "R&B",
					"RAP": "說唱",
					"K_POP": "K-Pop",
					"ELECTRONIC": "電音",
					"ROCK": "搖滾",
					"FOLK": "民謠",
					"GUDIAN": "古典",
					"JAZZ": "爵士",
					"BLUE": "藍調",
					"PUNK": "放克",
					"COUNTRY": "鄉村樂",
					"LIGHT": "輕音樂",
					"GUOFENG": "國風",
					"MANYAO": "慢搖DJ",
					"MUSICAL": "音樂劇",
					"ACG": "二次元",
					"JINGDIAN": "經典",
					"ORIGINAL_MUSICIAL": "寶藏原創",
					"YINGSHI": "影視",
					"CHINESE": "華語",
					"ENGLISH": "歐美",
					"YUEYU": "粵語",
					"JAPANESE": "日語",
					"FRANCH": "法語",
					"LATIN": "拉丁",
					"GLOBAL": "全球"
				}
			},
			"listeningRank": {
				"week": "聽歌排行 · 最近一週",
				"all": "聽歌排行 · 所有時間",
				"description": "按這個帳號在平臺上的收聽記錄排出的歌"
			}
		}
	}
};
//#endregion
//#region netease/core/neteaseEnv.ts
let current$1 = null;
const setNeteaseEnv = (env) => {
	current$1 = env;
};
/** The env of the last createSource. */
const neteaseEnv = () => {
	if (!current$1) throw new Error("[NetEase] the source was not created (createSource)");
	return current$1;
};
/** The desktop app: requests go to the main entry's embedded API. */
const isNeteaseDesktop = () => !neteaseEnv().web;
/** The mod's text `key` as a FoliumText, for what the host writes out itself. */
const neteaseTextKey = (key, params) => neteaseEnv().text(key, params);
/** An error the host reads (folium.sources.error): `cause` is NetEase's code and words where there are some. */
const neteaseError = (code, message, cause) => neteaseEnv().error(code, message, cause === void 0 ? {} : { cause });
/**
* An error of neteaseError (with `code`, where given). Read by its shape, not by who made it: the host hands the error
* back to describeFailure as a copy named after the source (sourceAdapter/kit.ts), and no other source's errors reach
* here.
*/
const isNeteaseError = (error, code) => {
	const own = error instanceof Error ? error.code : void 0;
	return typeof own === "string" && ERROR_CODES.has(own) && (code === void 0 || own === code);
};
const ERROR_CODES = /* @__PURE__ */ new Set([
	"auth-required",
	"unsupported",
	"not-public",
	"unavailable",
	"not-playable",
	"preview-only",
	"subscription-required",
	"region-restricted",
	"network",
	"invalid-response"
]);
/** The stored sign-in cookie; empty for none. */
const readNeteaseCookie = () => neteaseEnv().pageStore("netease").get("cookie") || "";
/** The stored anonymous cookie; empty for none. */
const readNeteaseAnonymousCookie = () => neteaseEnv().pageStore("netease").get("anonymous_cookie") || "";
//#endregion
//#region kit/src/errorText.ts
/**
* 抛出来的东西的那句话。一个错自己没有话（AggregateError）：是它里面第一个错的话，或者 cause 的话。
* 抛的不是错而是一个对象（一个 adapter 把平台的回答原样抛了）：是它的 JSON。
*/
const errorMessage = (thrown) => {
	if (thrown instanceof Error) {
		if (thrown.message) return thrown.message;
		const { errors, cause } = thrown;
		const inside = Array.isArray(errors) ? errors[0] : cause;
		return inside instanceof Error ? inside.message : "";
	}
	if (typeof thrown !== "object" || thrown === null) return String(thrown);
	try {
		return JSON.stringify(thrown) ?? Object.prototype.toString.call(thrown);
	} catch {
		return Object.prototype.toString.call(thrown);
	}
};
/** 一个代号或者状态码：字符串原样，数转成字符串，别的没有。 */
const codeText = (value) => typeof value === "string" ? value : typeof value === "number" && Number.isFinite(value) ? String(value) : void 0;
/**
* 一个抛出的错拆成字段：名字、那句话、代号和调用栈（后两样有才带）。放进一个对象里打日志时用它：
* 对象里的 Error 本身在会话日志里会被 JSON 化成 {}。
*/
const errorFields = (thrown) => {
	const { name, code, stack } = thrown instanceof Error ? thrown : {};
	const held = codeText(code);
	return {
		name: typeof name === "string" && name ? name : "Error",
		message: errorMessage(thrown),
		...held !== void 0 ? { code: held } : {},
		...typeof stack === "string" && stack ? { stack } : {}
	};
};
/**
* A memory of what was used, kept for as long as the adapter that made it holds it (nothing is
* stored). It is kept by scope: a key the adapter chooses for the things that take turns with
* each other, the same key in every read (a shelf's id for its entries, a word for the songs
* asked with). The memory keeps the order of use itself: what is noted later was used later,
* within one read too, so that a list of any length is gone through evenly.
*/
const createHandedOut = () => {
	/** By scope, each key with its place in the order of use; a scope's keys stand in that order, the one used longest ago first. */
	const scopes = /* @__PURE__ */ new Map();
	let uses = 0;
	return {
		/** Whether `key` was used in `scope`, as far as the scope remembers. */
		has: (scope, key) => scopes.get(scope)?.has(key) ?? false,
		/**
		* `candidates` in the order to use them in: the ones never used in `scope` first, in the
		* order they came in, then the others, the one used longest ago first.
		*/
		inTurn(scope, candidates, keyOf) {
			const usedAt = scopes.get(scope);
			const placeOf = (candidate) => usedAt?.get(keyOf(candidate)) ?? -Infinity;
			return [...candidates].sort((left, right) => placeOf(left) === placeOf(right) ? 0 : placeOf(left) - placeOf(right));
		},
		/** Notes that `keys` were used in `scope`, now and in this order. */
		note(scope, keys) {
			const usedAt = scopes.get(scope) ?? /* @__PURE__ */ new Map();
			scopes.set(scope, usedAt);
			for (const key of keys) {
				usedAt.delete(key);
				usedAt.set(key, uses += 1);
			}
			for (const key of usedAt.keys()) {
				if (usedAt.size <= 5e3) break;
				usedAt.delete(key);
			}
		}
	};
};
/** A cursor of the read numbered `read`: the number, then what the adapter says in it. */
const stampCursor = (read, words) => `${read}:${words}`;
/** What a cursor says, where it is of the read numbered `read`; null for a cursor of another read. */
const cursorWords = (cursor, read) => {
	const at = cursor.indexOf(":");
	return at > 0 && Number(cursor.slice(0, at)) === read ? cursor.slice(at + 1) : null;
};
//#endregion
//#region kit/src/fmModes.ts
const mode = (id, labelFallback, ...keywords) => Object.freeze({
	id,
	labelFallback,
	keywords: Object.freeze(keywords)
});
/**
* The standard modes in the order a picker shows them. SCENE_RCMD sits last: it is the only mode the scene row can
* select on the listener's behalf, so the row below it reads as its continuation.
*/
const PERSONAL_FM_MODE_INFO = Object.freeze([
	mode("DEFAULT", "Default", "moren", "mr"),
	mode("FAMILIAR", "Familiar", "shuxi", "sx"),
	mode("EXPLORE", "Explore", "tansuo", "ts"),
	mode("PUZZLE_MODE_RCMD", "Puzzle", "pintu", "pt"),
	mode("SCENE_RCMD", "Scene", "changjing", "cj")
]);
/**
* The `modes` of a personal FM catalogue: the standard modes among `ids`, in the standard order (not the order of
* `ids`), each named by `label(id)` (a source hands `folium.i18n.key(…)` of its own locale files) and carrying its
* keywords. An id that is no standard mode is left out.
*
* ```ts
* modes: personalFmModes(['DEFAULT', 'FAMILIAR', 'EXPLORE', 'SCENE_RCMD'], id => folium.i18n.key(`fm.mode.${id}`)),
* ```
*/
const personalFmModes = (ids, label) => PERSONAL_FM_MODE_INFO.filter((info) => ids.includes(info.id)).map((info) => ({
	id: info.id,
	label: label(info.id),
	keywords: [...info.keywords]
}));
//#endregion
//#region kit/src/loginRequestLimit.ts
const LOGIN_REQUEST_LIMIT_MS = 2e4;
var LoginRequestTimeout = class extends Error {
	constructor() {
		super(`The sign-in request was not answered in ${LOGIN_REQUEST_LIMIT_MS / 1e3} s`);
		this.name = "LoginRequestTimeout";
	}
};
const limits = /* @__PURE__ */ new Set();
/**
* 给登录的一个请求加上时限。`run` 拿到的 signal 交给 fetch：到点时请求被中止，并以 LoginRequestTimeout
* 失败；不认 signal 的请求（IPC）到点后只是不再等它。在时限内有了结果的，成功和失败都原样交出去。
*/
const withLoginRequestLimit = (run) => {
	const controller = new AbortController();
	return new Promise((resolve, reject) => {
		const timer = setTimeout(() => {
			limits.delete(timer);
			reject(new LoginRequestTimeout());
			controller.abort();
		}, LOGIN_REQUEST_LIMIT_MS);
		limits.add(timer);
		new Promise((settle) => settle(run(controller.signal))).then(resolve, reject).finally(() => {
			clearTimeout(timer);
			limits.delete(timer);
		});
	});
};
//#endregion
//#region netease/core/netease.ts
let songCopyrightRecommendationApiSupported = null;
const getWebApiBase = () => (neteaseEnv().web?.apiBase ?? "").trim().replace(/\/$/, "");
const NETEASE_API_UNAVAILABLE = "NETEASE_API_UNAVAILABLE";
const NETEASE_API_BASE_MISSING = "NETEASE_API_BASE_MISSING";
/** The Electron backend is not listening (`getApiBase`). */
const isNeteaseApiUnavailable = (error) => error?.code === NETEASE_API_UNAVAILABLE;
/** The request never reached the API: `fetchWithCreds` marks such an error; a bare fetch throws a TypeError. */
const isNeteaseNetworkFailure = (error) => error?.networkFailure === true || error instanceof TypeError && /fetch/i.test(error.message);
const NETEASE_API_OFFLINE = "NETEASE_API_OFFLINE";
var NeteaseLoginHttpError = class extends Error {
	httpStatus;
	answer;
	constructor(httpStatus, answer) {
		super(`The NetEase API answered the sign-in request with HTTP ${httpStatus}`);
		this.httpStatus = httpStatus;
		this.answer = answer;
		this.name = "NeteaseLoginHttpError";
	}
};
const errorStatuses = /* @__PURE__ */ new WeakMap();
const httpErrorStatusOf = (answer) => typeof answer === "object" && answer !== null ? errorStatuses.get(answer) : void 0;
const NETEASE_ONLINE_REQUEST_LIMIT_MS = 6e4;
/**
* 给一个请求加上 `limitMs` 的时限（宿主 failure/onlineRequestLimit.ts 的同一个做法）。`run` 拿到的 signal 交给 fetch：
* 到点时请求被中止，以 network 的错失败。在时限内有了结果的，成功和失败都原样交出去。
*/
const withOnlineRequestLimit = (run, limitMs) => {
	const controller = new AbortController();
	return new Promise((resolve, reject) => {
		const timer = setTimeout(() => {
			reject(neteaseError("network", `The request was not answered in ${limitMs / 1e3} s`, { timedOut: true }));
			controller.abort();
		}, limitMs);
		new Promise((settle) => settle(run(controller.signal))).then(resolve, reject).finally(() => clearTimeout(timer));
	});
};
const NETEASE_PORT_POLL_INTERVAL_MS = 250;
const NETEASE_PORT_WAIT_TIMEOUT_MS = 45e3;
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let knownStatus = null;
/** The main entry told of a change (rpc.on('status')): the next request reads the port from it. */
const rememberNeteaseBackendStatus = (status) => {
	knownStatus = status;
};
let statusHeard = null;
const hearNeteaseBackendStatus = (listener) => {
	statusHeard = listener;
};
const askMain = async (name, ...args) => {
	const status = await neteaseEnv().call(name, ...args);
	knownStatus = status;
	statusHeard?.(status);
	return status;
};
const askStatus$1 = () => askMain("status");
const runningPort = (status) => status?.status === "running" && typeof status.port === "number" && Number.isInteger(status.port) && status.port > 0 ? status.port : null;
const waitForNeteasePort = async () => {
	const known = runningPort(knownStatus);
	if (known) return {
		port: known,
		status: knownStatus
	};
	const deadline = Date.now() + NETEASE_PORT_WAIT_TIMEOUT_MS;
	let askedAgain = false;
	for (;;) {
		let status = await askStatus$1();
		const port = runningPort(status);
		if (port) return {
			port,
			status
		};
		if (status?.status === "error" && status.offline === true) {
			if (askedAgain) return {
				port: "offline",
				status
			};
			askedAgain = true;
			status = await askMain("restart", "needed");
			if (status?.status === "error") return {
				port: status.offline === true ? "offline" : null,
				status
			};
			continue;
		}
		if (status?.status !== "starting" && status?.status !== "idle" || Date.now() >= deadline) return {
			port: null,
			status
		};
		await delay(NETEASE_PORT_POLL_INTERVAL_MS);
	}
};
const getApiBase = async () => {
	if (isNeteaseDesktop()) {
		const { port, status } = await waitForNeteasePort();
		if (port === "offline") throw new Error(NETEASE_API_OFFLINE);
		if (port === null) {
			const state = status?.status ?? "unknown";
			throw Object.assign(/* @__PURE__ */ new Error(`${NETEASE_API_UNAVAILABLE}: local NetEase API is ${state}${status?.error ? ` (${status.error})` : ""}`), { code: NETEASE_API_UNAVAILABLE });
		}
		return `http://127.0.0.1:${port}`;
	}
	const configuredApiBase = getWebApiBase();
	if (configuredApiBase) return configuredApiBase;
	throw Object.assign(/* @__PURE__ */ new Error("Failed to access environment variables for API base. Please configure the apiBase of this source in the deployment's web sources."), { code: NETEASE_API_BASE_MISSING });
};
const eitherSignal = (caller, limit) => {
	if (!caller) return limit;
	if (caller.aborted) return caller;
	const controller = new AbortController();
	const abort = (from) => () => controller.abort(from.reason);
	caller.addEventListener("abort", abort(caller), { once: true });
	limit.addEventListener("abort", abort(limit), { once: true });
	return controller.signal;
};
const setAnonymousCookie = (value) => {
	neteaseEnv().pageStore("netease").set("anonymous_cookie", value);
};
const fetchWithCreds = async (endpoint, options = {}, limit) => {
	const base = await getApiBase();
	const url = `${base}${endpoint}`;
	const defaultOptions = {
		...options,
		mode: "cors"
	};
	const needsTimestamp = endpoint.includes("/login") || endpoint.includes("/user") || endpoint.includes("/playlist/detail");
	let finalUrl = url;
	if (needsTimestamp) {
		const separator = finalUrl.includes("?") ? "&" : "?";
		finalUrl = `${finalUrl}${separator}timestamp=${Date.now()}`;
	}
	const storedCookie = readNeteaseCookie();
	let cookieToUse = storedCookie;
	if (!cookieToUse) {
		if (!(endpoint.startsWith("/login") || endpoint.startsWith("/user/account") || endpoint.startsWith("/logout"))) {
			let anonCookie = readNeteaseAnonymousCookie();
			if (!anonCookie && !endpoint.startsWith("/register/anonimous")) try {
				const register = (signal) => fetch(`${base}/register/anonimous?timestamp=${Date.now()}`, signal ? { signal } : void 0).then((r) => r.json());
				const anonRes = await (limit === "online" ? withOnlineRequestLimit(register, NETEASE_ONLINE_REQUEST_LIMIT_MS) : register());
				if (anonRes && typeof anonRes.cookie === "string" && anonRes.cookie) {
					anonCookie = anonRes.cookie;
					setAnonymousCookie(anonCookie);
				}
			} catch (e) {
				console.warn("Failed to fetch anonymous cookie", e);
			}
			cookieToUse = anonCookie;
		}
	}
	if (cookieToUse) {
		const sep = finalUrl.includes("?") ? "&" : "?";
		finalUrl = `${finalUrl}${sep}cookie=${encodeURIComponent(cookieToUse)}`;
	}
	const target = endpoint.split("?")[0];
	const send = async (signal) => {
		let res;
		try {
			res = await fetch(finalUrl, {
				...defaultOptions,
				credentials: "omit",
				...signal ? { signal: eitherSignal(options.signal, signal) } : {}
			});
		} catch (error) {
			if (isNeteaseDesktop()) knownStatus = null;
			throw Object.assign(new Error(`NetEase API request ${target} failed: ${error instanceof Error ? error.message : String(error)}`, { cause: error }), { networkFailure: true });
		}
		const text = await res.text();
		let body;
		try {
			body = JSON.parse(text);
		} catch {
			throw Object.assign(/* @__PURE__ */ new Error(`NetEase API ${target} returned HTTP ${res.status} without a JSON body: ${text.slice(0, 200) || "(empty)"}`), { httpStatus: res.status });
		}
		if (limit === "sign-in" && !res.ok) throw new NeteaseLoginHttpError(res.status, body);
		if (!res.ok && typeof body === "object" && body !== null) errorStatuses.set(body, res.status);
		return body;
	};
	const data = await (limit === "sign-in" ? withLoginRequestLimit(send) : limit === "online" ? withOnlineRequestLimit(send, NETEASE_ONLINE_REQUEST_LIMIT_MS) : send());
	if (!storedCookie && cookieToUse && (data?.code === 301 || data?.code === 401 || data?.code === 403)) setAnonymousCookie(null);
	return data;
};
/**
* One request of the platform's raw endpoints (neteaseRaw.ts): `route` is the local backend's route
* (`/user/record`), `query` the parameters already written as a query string. The session is added like
* for every other request; it gets the limit of online requests, and `signal` aborts it as well.
*/
const requestNeteaseRoute = (route, query, signal) => fetchWithCreds(query ? `${route}?${query}` : route, { signal }, "online");
/** What the module keeps between requests: the backend's port and whether this API build has the replacement route. */
const resetNeteaseTransport = () => {
	knownStatus = null;
	songCopyrightRecommendationApiSupported = null;
};
const toHttps = (url) => {
	if (typeof url !== "string" || !url) return "";
	return url.replace(/^http:/, "https:");
};
const normalizeArtistName = (value) => {
	if (typeof value === "string") return value;
	if (value && typeof value.name === "string") return value.name;
	return "";
};
const normalizeArtists = (source) => {
	if (!source) return [];
	if (Array.isArray(source)) return source.map((artist) => ({
		id: Number(artist?.id ?? 0),
		name: normalizeArtistName(artist)
	})).filter((artist) => artist.name);
	if (typeof source === "string") return source.split(/[\/,]/).map((name) => name.trim()).filter(Boolean).map((name) => ({
		id: 0,
		name
	}));
	return [];
};
const getCloudCoverFallback = (raw) => raw?.simpleSong?.al?.picUrl || raw?.simpleSong?.album?.coverUrl || raw?.simpleSong?.album?.picUrl || raw?.al?.picUrl || raw?.album?.coverUrl || raw?.album?.picUrl || raw?.cover;
const normalizeSongPrivilege = (value) => {
	const raw = value;
	if (!raw || typeof raw !== "object") return;
	return {
		id: typeof raw.id === "number" ? raw.id : void 0,
		fee: typeof raw.fee === "number" ? raw.fee : void 0,
		payed: typeof raw.payed === "number" ? raw.payed : void 0,
		st: typeof raw.st === "number" ? raw.st : void 0,
		pl: typeof raw.pl === "number" ? raw.pl : void 0,
		dl: typeof raw.dl === "number" ? raw.dl : void 0,
		flag: typeof raw.flag === "number" ? raw.flag : void 0,
		cs: typeof raw.cs === "boolean" ? raw.cs : void 0
	};
};
const normalizeNoCopyrightRecommendation = (value) => {
	const raw = value;
	if (!raw || typeof raw !== "object") return null;
	return {
		type: typeof raw.type === "number" ? raw.type : void 0,
		typeDesc: typeof raw.typeDesc === "string" ? raw.typeDesc : void 0,
		songId: typeof raw.songId === "string" || typeof raw.songId === "number" ? raw.songId : void 0,
		thirdPartySong: raw.thirdPartySong ?? null,
		expInfo: raw.expInfo ?? null
	};
};
const applyPrivilegeToSong = (song, privilege) => {
	if (!privilege) return song;
	return {
		...song,
		privilege
	};
};
const mergeSongsWithPrivileges = (songs, privileges) => {
	const normalizedSongs = Array.isArray(songs) ? songs.map((song) => normalizeSongResult(song)) : [];
	if (!Array.isArray(privileges) || privileges.length === 0 || normalizedSongs.length === 0) return normalizedSongs;
	const normalizedPrivileges = privileges.map((privilege) => normalizeSongPrivilege(privilege));
	const privilegeById = /* @__PURE__ */ new Map();
	normalizedPrivileges.forEach((privilege) => {
		if (typeof privilege?.id === "number") privilegeById.set(privilege.id, privilege);
	});
	return normalizedSongs.map((song, index) => {
		const alignedPrivilege = normalizedPrivileges[index];
		const privilege = alignedPrivilege?.id === song.id ? alignedPrivilege : privilegeById.get(song.id) ?? alignedPrivilege;
		if (!privilege) return song;
		return {
			...song,
			privilege
		};
	});
};
const normalizeSongResult = (value) => {
	const raw = value;
	const base = raw?.simpleSong || raw;
	const tValue = Number(base?.t ?? raw?.t ?? 0);
	const sourceType = tValue === 1 || tValue === 2 ? "cloud" : "netease";
	const artists = normalizeArtists(base?.ar || base?.artists);
	const albumName = base?.al?.name || base?.album?.name || "Unknown Album";
	const albumId = Number(base?.al?.id ?? base?.album?.id ?? raw?.al?.id ?? raw?.album?.id ?? 0);
	const picUrl = toHttps(getCloudCoverFallback(raw));
	const duration = Number(base?.durationMs ?? base?.dt ?? base?.duration ?? raw?.duration ?? raw?.songLength ?? 0);
	return {
		id: Number(base?.id ?? raw?.id ?? 0),
		name: base?.name || raw?.songName || raw?.fileName || "Unknown Song",
		artists,
		album: {
			id: albumId,
			name: albumName,
			coverUrl: picUrl || void 0
		},
		durationMs: duration,
		aliases: Array.isArray(base?.alia) ? base.alia : [],
		translatedNames: Array.isArray(base?.tns) ? base.tns : [],
		t: tValue,
		sourceType,
		fee: typeof (base?.fee ?? raw?.fee) === "number" ? Number(base?.fee ?? raw?.fee) : void 0,
		noCopyrightRcmd: normalizeNoCopyrightRecommendation(base?.noCopyrightRcmd ?? raw?.noCopyrightRcmd),
		resourceState: typeof (base?.resourceState ?? raw?.resourceState) === "boolean" ? Boolean(base?.resourceState ?? raw?.resourceState) : void 0,
		privilege: normalizeSongPrivilege(base?.privilege ?? raw?.privilege)
	};
};
const isSongMarkedUnavailable = (song) => {
	if (!song) return false;
	return typeof song.privilege?.st === "number" && song.privilege.st < 0;
};
const NETEASE_TAKEN_DOWN_ST = -200;
/**
* Whether a NetEase song can be played, from its privilege alone: taken down only where st is -200,
* no level plays (pl is 0 or less) and it is not in the cloud disk. Any other negative st is a
* restriction the request for its address tells about. What a request answers never changes this.
*/
const resolveNeteaseSongAvailability = (song) => {
	const privilege = song?.privilege;
	const st = privilege?.st;
	if (typeof st !== "number" || st >= 0) return { state: "playable" };
	const hasPlayableLevel = typeof privilege?.pl === "number" && privilege.pl > 0;
	if (st === NETEASE_TAKEN_DOWN_ST && !hasPlayableLevel && privilege?.cs !== true) {
		const typeDesc = song?.noCopyrightRcmd?.typeDesc;
		return {
			state: "unavailable",
			reason: "taken-down",
			...typeof typeDesc === "string" ? { label: typeDesc } : {}
		};
	}
	return {
		state: "unknown",
		reason: "restricted"
	};
};
const getSongAlternativeVersionId = (song) => {
	if (!song || !isSongMarkedUnavailable(song)) return null;
	const candidate = song.noCopyrightRcmd?.songId;
	if (typeof candidate === "number" && Number.isFinite(candidate) && candidate > 0) return candidate;
	if (typeof candidate === "string" && candidate.trim()) {
		const parsed = Number(candidate);
		if (Number.isFinite(parsed) && parsed > 0) return parsed;
	}
	return null;
};
const getReplacementSongFromDetailResponse = (response, replacementSongId) => {
	const songs = Array.isArray(response?.songs) ? response.songs : [];
	const replacementSong = songs.find((candidate) => candidate.id === replacementSongId) || songs[0];
	if (!replacementSong || isSongMarkedUnavailable(replacementSong)) return null;
	return replacementSong;
};
const normalizeUnavailableSongReplacement = (response) => {
	if (response?.code !== 200) return null;
	const rawReplacementSong = response?.data?.rcmd;
	if (!rawReplacementSong || typeof rawReplacementSong !== "object") return null;
	const replacementSong = applyPrivilegeToSong(normalizeSongResult(rawReplacementSong), normalizeSongPrivilege(response?.data?.sp));
	if (!replacementSong.id || isSongMarkedUnavailable(replacementSong)) return null;
	const typeDesc = typeof response?.data?.originSong?.noCopyrightRcmd?.typeDesc === "string" ? response.data.originSong.noCopyrightRcmd.typeDesc : void 0;
	return {
		replacementSong,
		replacementSongId: replacementSong.id,
		typeDesc
	};
};
const getSongDetail = async (ids) => {
	const idParam = Array.isArray(ids) ? ids.join(",") : String(ids);
	const res = await fetchWithCreds(`/song/detail?ids=${idParam}`);
	res.songs = mergeSongsWithPrivileges(res.songs, res.privileges);
	return res;
};
const isNeteaseRouteMissingResponse = (raw) => {
	const answer = raw;
	return Number(answer?.code) === 404 && answer?.msg === "Not Found" && answer?.data === null;
};
const getSongCopyrightRecommendation = async (songId) => {
	let result;
	try {
		result = await fetchWithCreds(`/song/copyright/rcmd?songid=${songId}`);
	} catch (error) {
		if (error?.httpStatus === 404) return {
			replacement: null,
			routeMissing: true
		};
		throw error;
	}
	if (isNeteaseRouteMissingResponse(result)) return {
		replacement: null,
		routeMissing: true
	};
	if (httpErrorStatusOf(result) === 502) {
		const said = result?.msg || result?.message;
		throw neteaseError("network", "The NetEase API could not reach NetEase for the replacement", {
			code: Number(result?.code),
			...said ? { message: String(said) } : {},
			httpStatus: 502
		});
	}
	return {
		replacement: normalizeUnavailableSongReplacement(result),
		routeMissing: false
	};
};
const getUnavailableSongReplacement = async (song) => {
	if (!song || !isSongMarkedUnavailable(song)) return null;
	const fallbackTypeDesc = typeof song.noCopyrightRcmd?.typeDesc === "string" ? song.noCopyrightRcmd.typeDesc : void 0;
	const replacementSongId = getSongAlternativeVersionId(song);
	let detailError = null;
	if (replacementSongId) try {
		const detailResponse = await getSongDetail(replacementSongId);
		const replacementSong = getReplacementSongFromDetailResponse(detailResponse, replacementSongId);
		if (replacementSong) return {
			replacementSong,
			replacementSongId,
			typeDesc: fallbackTypeDesc
		};
	} catch (error) {
		detailError = error;
	}
	if (songCopyrightRecommendationApiSupported === false) {
		if (detailError) throw detailError;
		return null;
	}
	let recommendationError = null;
	try {
		const { replacement, routeMissing } = await getSongCopyrightRecommendation(song.id);
		if (replacement) {
			songCopyrightRecommendationApiSupported = true;
			return {
				...replacement,
				typeDesc: replacement.typeDesc || fallbackTypeDesc
			};
		}
		if (routeMissing && !isNeteaseDesktop()) songCopyrightRecommendationApiSupported = false;
	} catch (error) {
		recommendationError = error;
	}
	if (detailError) throw detailError;
	if (recommendationError) throw recommendationError;
	return null;
};
const getProcessedLyricPayload = (response) => {
	if (!response) return { type: "netease" };
	if (response.lrc || response.yrc || response.tlyric || response.ytlrc || response.romalrc || response.yromalrc) return {
		type: "netease",
		...response
	};
	if (response.data && (response.data.lrc || response.data.yrc || response.data.tlyric || response.data.ytlrc || response.data.romalrc || response.data.yromalrc)) return {
		type: "netease",
		...response.data
	};
	const lyricText = response.lyric || response.data?.lyric || response.data?.lrc || response.data?.lyrics;
	if (typeof lyricText === "string") return {
		type: "netease",
		lrc: { lyric: lyricText }
	};
	return {
		type: "netease",
		...response
	};
};
const neteaseApi = {
	logout: async () => {
		const cookie = readNeteaseCookie();
		return fetchWithCreds(cookie ? `/logout?cookie=${encodeURIComponent(cookie)}` : `/logout`);
	},
	getQrKey: async () => {
		return fetchWithCreds(`/login/qr/key`, {}, "sign-in");
	},
	createQr: async (key) => {
		return fetchWithCreds(`/login/qr/create?key=${key}&qrimg=true`, {}, "sign-in");
	},
	checkQr: async (key) => {
		return fetchWithCreds(`/login/qr/check?key=${key}`, {}, "sign-in");
	},
	getLoginStatus: async () => {
		const res = await fetchWithCreds(`/login/status`);
		if (res.data?.profile) {
			res.data.profile.avatarUrl = toHttps(res.data.profile.avatarUrl);
			res.data.profile.backgroundUrl = toHttps(res.data.profile.backgroundUrl);
		}
		return res;
	},
	getUserAccount: async () => {
		const res = await fetchWithCreds(`/user/account`);
		if (res.profile) {
			res.profile.avatarUrl = toHttps(res.profile.avatarUrl);
			res.profile.backgroundUrl = toHttps(res.profile.backgroundUrl);
		}
		return res;
	},
	likeSong: async (id, like = true) => {
		return fetchWithCreds(`/like?id=${id}&like=${like}`);
	},
	/**
	* 听歌打卡 (NCBL 加密日志版)。写用户账号，只应在真实播放之后调用一次。
	*
	* `sourceid` 是可选的，这里刻意不发：应用里没有"这条队列来自哪个歌单"的记录，凑一个来源等于
	* 上报假数据。`source` 同样留给服务端默认值。
	*/
	scrobbleV1: async (params) => {
		const query = new URLSearchParams({
			id: String(params.id),
			time: String(params.time)
		});
		if (params.name) query.set("name", params.name);
		if (params.artist) query.set("artist", params.artist);
		if (params.level) query.set("level", params.level);
		if (params.bitrate) query.set("bitrate", String(params.bitrate));
		if (params.total) query.set("total", String(params.total));
		return fetchWithCreds(`/scrobble/v1?${query.toString()}`);
	},
	getLikedSongs: async (uid) => {
		return fetchWithCreds(`/likelist?uid=${uid}&timestamp=${Date.now()}`);
	},
	getUserPlaylists: async (uid, limit = 50, offset = 0) => {
		const res = await fetchWithCreds(`/user/playlist?uid=${uid}&limit=${limit}&offset=${offset}`);
		if (res.playlist) res.playlist.forEach((p) => {
			p.coverImgUrl = toHttps(p.coverImgUrl);
			if (p.creator) p.creator.avatarUrl = toHttps(p.creator.avatarUrl);
		});
		return res;
	},
	getPlaylistTracks: async (id, limit = 50, offset = 0) => {
		const res = await fetchWithCreds(`/playlist/track/all?id=${id}&limit=${limit}&offset=${offset}`, {}, "online");
		res.songs = mergeSongsWithPrivileges(res.songs, res.privileges);
		return res;
	},
	getPlaylistDetail: async (id) => {
		const res = await fetchWithCreds(`/playlist/detail?id=${id}`);
		if (res.playlist) {
			res.playlist.coverImgUrl = toHttps(res.playlist.coverImgUrl);
			if (res.playlist.creator) res.playlist.creator.avatarUrl = toHttps(res.playlist.creator.avatarUrl);
			if (res.playlist.tracks) res.playlist.tracks = mergeSongsWithPrivileges(res.playlist.tracks, res.privileges);
		}
		return res;
	},
	updatePlaylistTracks: async (op, pid, tracks) => {
		const trackParam = Array.isArray(tracks) ? tracks.join(",") : String(tracks);
		return fetchWithCreds(`/playlist/tracks?op=${op}&pid=${pid}&tracks=${trackParam}&timestamp=${Date.now()}`);
	},
	getAlbum: async (id) => {
		const res = await fetchWithCreds(`/album?id=${id}`, {}, "online");
		if (res.album) res.album.picUrl = toHttps(res.album.picUrl);
		if (res.songs) res.songs = mergeSongsWithPrivileges(res.songs, res.privileges);
		return res;
	},
	getSongDetail: async (ids) => {
		return getSongDetail(ids);
	},
	getFavoriteAlbums: async (limit = 25, offset = 0) => {
		const res = await fetchWithCreds(`/album/sublist?limit=${limit}&offset=${offset}`);
		if (res.data) res.data.forEach((a) => {
			a.picUrl = toHttps(a.picUrl);
		});
		return res;
	},
	getArtistDetail: async (id) => {
		const res = await fetchWithCreds(`/artist/detail?id=${id}`);
		if (res.data && res.data.artist) {
			res.data.artist.cover = toHttps(res.data.artist.cover);
			res.data.artist.avatar = toHttps(res.data.artist.avatar);
		}
		return res;
	},
	getArtistAlbums: async (id, limit = 30, offset = 0) => {
		const res = await fetchWithCreds(`/artist/album?id=${id}&limit=${limit}&offset=${offset}`);
		if (res.hotAlbums) res.hotAlbums.forEach((a) => {
			a.picUrl = toHttps(a.picUrl);
		});
		return res;
	},
	getAllArtistAlbums: async (id) => {
		const limit = 50;
		const albums = [];
		const seenIds = /* @__PURE__ */ new Set();
		for (let page = 0; page < 200; page++) {
			const res = await neteaseApi.getArtistAlbums(id, limit, page * limit);
			const pageAlbums = Array.isArray(res?.hotAlbums) ? res.hotAlbums : [];
			let added = 0;
			for (const album of pageAlbums) {
				const key = String(album?.id ?? `${page}:${added}`);
				if (seenIds.has(key)) continue;
				seenIds.add(key);
				albums.push(album);
				added++;
			}
			if (!res?.more || pageAlbums.length === 0 || added === 0) break;
		}
		return albums;
	},
	getArtistTopSongs: async (id) => {
		const res = await fetchWithCreds(`/artist/top/song?id=${id}`);
		res.songs = mergeSongsWithPrivileges(res.songs, res.privileges);
		return res;
	},
	getArtistSongs: async (id, limit = 50, offset = 0, order = "hot") => {
		const res = await fetchWithCreds(`/artist/songs?id=${id}&limit=${limit}&offset=${offset}&order=${order}`);
		res.songs = mergeSongsWithPrivileges(res.songs, res.privileges);
		return res;
	},
	getSongUrl: async (id, level = "exhigh") => {
		return fetchWithCreds(`/song/url/v1?id=${id}&level=${level}&randomCNIP=true&https=true`, {}, "online");
	},
	getLyric: async (id) => {
		return fetchWithCreds(`/lyric/new?id=${id}`);
	},
	getChorus: async (id) => {
		return fetchWithCreds(`/song/chorus?id=${id}`);
	},
	getCloudLyric: async (uid, sid) => {
		return fetchWithCreds(`/cloud/lyric/get?uid=${uid}&sid=${sid}`);
	},
	getUserRecord: async (uid, type) => {
		return fetchWithCreds(`/user/record?uid=${uid}&type=${type}`);
	},
	getUserCloud: async (limit = 200, offset = 0) => {
		const res = await fetchWithCreds(`/user/cloud?limit=${limit}&offset=${offset}`);
		const normalizedSongs = (res.data || []).map((item) => normalizeSongResult({
			...item,
			t: item?.t ?? 1,
			simpleSong: item?.simpleSong ? {
				...item.simpleSong,
				t: item.simpleSong.t ?? item?.t ?? 1
			} : item.simpleSong
		}));
		return {
			...res,
			songs: normalizedSongs
		};
	},
	getUserCloudDetail: async (ids) => {
		const idParam = Array.isArray(ids) ? ids.join(",") : String(ids);
		const res = await fetchWithCreds(`/user/cloud/detail?id=${idParam}`);
		return {
			...res,
			songs: (res.data || []).map((item) => normalizeSongResult({
				...item,
				t: item?.t ?? 1,
				simpleSong: item?.simpleSong ? {
					...item.simpleSong,
					t: item.simpleSong.t ?? item?.t ?? 1
				} : item.simpleSong
			}))
		};
	},
	normalizeSongResult,
	getProcessedLyricPayload,
	getUnavailableSongReplacement,
	cloudSearch: async (keywords, limit = 30, offset = 0, type = 1) => {
		const typeParam = type === 1 ? "" : `&type=${type}`;
		const res = await fetchWithCreds(`/cloudsearch?keywords=${encodeURIComponent(keywords)}&limit=${limit}&offset=${offset}${typeParam}`);
		if (res.result && type === 1) res.result.songs = mergeSongsWithPrivileges(res.result.songs, res.result.privileges ?? res.privileges);
		return res;
	},
	getPersonalFm: async (options) => {
		const fetchDefaultFm = () => fetchWithCreds(`/personal_fm?timestamp=${Date.now()}`);
		const mode = options?.mode;
		if (!mode || mode === "DEFAULT") return fetchDefaultFm();
		const params = new URLSearchParams({ mode });
		if (mode === "SCENE_RCMD" && options?.submode) params.set("submode", options.submode);
		try {
			const res = await fetchWithCreds(`/personal/fm/mode?${params.toString()}&timestamp=${Date.now()}`);
			if (Array.isArray(res?.data) && res.data.length > 0) return res;
			console.warn("[Netease] personal fm mode unsupported, falling back", {
				mode,
				code: res?.code
			});
		} catch (error) {
			console.warn("[Netease] personal fm mode request failed, falling back", {
				mode,
				...errorFields(error)
			});
		}
		return fetchDefaultFm();
	},
	getDailyRecommendedSongs: async (afresh = false) => {
		const res = await fetchWithCreds(`/recommend/songs?afresh=${afresh}&timestamp=${Date.now()}`);
		const rawSongs = res.data?.dailySongs || res.data?.songs || res.recommendData?.dailySongs || res.songs || [];
		return {
			...res,
			songs: mergeSongsWithPrivileges(rawSongs, res.data?.privileges || res.privileges)
		};
	},
	dislikeDailyRecommendedSong: async (songId) => {
		const res = await fetchWithCreds(`/recommend/songs/dislike?id=${songId}&timestamp=${Date.now()}`);
		return {
			...res,
			song: res.data ? normalizeSongResult(res.data) : null
		};
	},
	getDailyRecommendationHistoryDates: async () => {
		const res = await fetchWithCreds(`/history/recommend/songs?timestamp=${Date.now()}`);
		const rawDates = res.data?.dates || res.dates || res.data || [];
		return {
			...res,
			dates: Array.isArray(rawDates) ? rawDates.map((item) => typeof item === "string" ? item : item?.date).filter((date) => typeof date === "string" && date.length > 0) : []
		};
	},
	getDailyRecommendationHistoryDetail: async (date) => {
		const res = await fetchWithCreds(`/history/recommend/songs/detail?date=${encodeURIComponent(date)}&timestamp=${Date.now()}`);
		const rawSongs = res.data?.dailySongs || res.data?.songs || res.recommendData?.dailySongs || res.songs || [];
		return {
			...res,
			songs: mergeSongsWithPrivileges(rawSongs, res.data?.privileges || res.privileges)
		};
	},
	getDailyStyleConfigs: async () => fetchWithCreds(`/recommend/category/configs?timestamp=${Date.now()}`),
	getDailyStyleSongs: async () => {
		const res = await fetchWithCreds(`/recommend/category/songs?timestamp=${Date.now()}`);
		return {
			...res,
			songs: mergeSongsWithPrivileges(res.data?.dailySongs || [], res.data?.privileges)
		};
	},
	setDailyStyle: async (categoryId, tagIds) => fetchWithCreds(`/recommend/category/set?category=${categoryId}&tags=${tagIds.join(",")}&timestamp=${Date.now()}`),
	getPersonalizedPlaylists: async (limit = 35) => {
		return fetchWithCreds(`/personalized?limit=${limit}`);
	},
	hasAccountSession: () => Boolean(readNeteaseCookie()),
	getHomeBlocks: async (cursor) => {
		const params = new URLSearchParams({
			refresh: String(!cursor),
			timestamp: String(Date.now())
		});
		if (cursor) params.set("cursor", cursor);
		const res = await fetchWithCreds(`/homepage/block/page?${params.toString()}`);
		(Array.isArray(res.data?.blocks) ? res.data.blocks : []).forEach((block) => {
			(block?.creatives || []).forEach((creative) => {
				(creative?.resources || []).forEach((resource) => {
					if (resource?.uiElement?.image) resource.uiElement.image.imageUrl = toHttps(resource.uiElement.image.imageUrl);
				});
			});
		});
		return res;
	},
	getDailyRecommendedPlaylists: async () => {
		const res = await fetchWithCreds(`/recommend/resource?timestamp=${Date.now()}`);
		if (Array.isArray(res.recommend)) res.recommend.forEach((p) => {
			p.picUrl = toHttps(p.picUrl);
			if (p.creator) p.creator.avatarUrl = toHttps(p.creator.avatarUrl);
		});
		return res;
	},
	getToplists: async () => {
		const res = await fetchWithCreds(`/toplist`);
		if (Array.isArray(res.list)) res.list.forEach((p) => {
			p.coverImgUrl = toHttps(p.coverImgUrl);
		});
		return res;
	},
	getNewSongs: async (areaId = 0) => {
		const res = await fetchWithCreds(`/top/song?type=${areaId}`);
		return {
			...res,
			songs: (Array.isArray(res.data) ? res.data : []).map((song) => normalizeSongResult(song))
		};
	},
	getNewAlbums: async (limit = 30, offset = 0) => {
		const res = await fetchWithCreds(`/album/new?limit=${limit}&offset=${offset}`);
		if (Array.isArray(res.albums)) res.albums.forEach((a) => {
			a.picUrl = toHttps(a.picUrl);
		});
		return res;
	},
	getHotPlaylists: async (limit = 30, offset = 0) => {
		const res = await fetchWithCreds(`/top/playlist?order=hot&limit=${limit}&offset=${offset}`);
		if (Array.isArray(res.playlists)) res.playlists.forEach((p) => {
			p.coverImgUrl = toHttps(p.coverImgUrl);
			if (p.creator) p.creator.avatarUrl = toHttps(p.creator.avatarUrl);
		});
		return res;
	},
	getSimilarSongs: async (id) => {
		const res = await fetchWithCreds(`/simi/song?id=${id}`);
		return {
			...res,
			songs: (Array.isArray(res.songs) ? res.songs : []).map((song) => normalizeSongResult(song))
		};
	},
	fmTrash: async (songId) => {
		return fetchWithCreds(`/fm_trash?id=${songId}&timestamp=${Date.now()}`);
	},
	subscribePlaylist: async (id, subscribe = true) => {
		return fetchWithCreds(`/playlist/subscribe?t=${subscribe ? 1 : 2}&id=${id}&timestamp=${Date.now()}`);
	},
	subscribeAlbum: async (id, subscribe = true) => {
		return fetchWithCreds(`/album/sub?t=${subscribe ? 1 : 2}&id=${id}&timestamp=${Date.now()}`);
	},
	getPlaylistDetailDynamic: async (id) => {
		return fetchWithCreds(`/playlist/detail/dynamic?id=${id}`);
	},
	getAlbumDetailDynamic: async (id) => {
		return fetchWithCreds(`/album/detail/dynamic?id=${id}`);
	}
};
//#endregion
//#region netease/core/neteaseLoginDiagnostics.ts
const MAX_REQUESTS = 16;
const MAX_STARTUP_RUNS = 3;
const MAX_CONNECTIONS = 10;
const clock = (at) => typeof at === "number" && Number.isFinite(at) ? new Date(at).toISOString().slice(11, 23) : "--";
const valueText = (value) => {
	if (typeof value === "string") return /\s/.test(value) || value === "" ? JSON.stringify(value) : value;
	try {
		return JSON.stringify(value) || String(value);
	} catch {
		return String(value);
	}
};
const fieldsText = (fields) => fields && typeof fields === "object" ? Object.entries(fields).filter(([, value]) => value !== void 0).map(([key, value]) => `${key}=${valueText(value)}`).join(" ") : fields == null ? "" : typeof fields === "string" ? fields : valueText(fields);
const text = (value) => {
	if (value == null) return "?";
	return typeof value === "string" ? value : valueText(value);
};
const yesNo$1 = (value) => value == null ? "unknown" : value ? "yes" : "no";
const listOf = (value) => Array.isArray(value) ? value : [];
const section = (label, items, max, lineOf) => {
	const recent = items.slice(-max);
	return [{
		label,
		value: `${items.length}${items.length > recent.length ? ` (last ${recent.length})` : ""}, oldest first, UTC`
	}, ...recent.map((item) => ({
		label: `  ${label}`,
		value: lineOf(item)
	}))];
};
const appLines = (app) => {
	if (!app || typeof app !== "object") return [{
		label: "app",
		value: "unknown"
	}];
	const store = app.credentialStore;
	const encryption = store?.encryptionAvailable == null ? "unknown" : store.encryptionAvailable ? "yes" : "no";
	return [
		{
			label: "app",
			value: `${text(app.version)} electron ${text(app.electron)} (node ${text(app.node)}, chrome ${text(app.chrome)}) ${text(app.platform)} ${text(app.arch)}`
		},
		{
			label: "os",
			value: `${text(app.osRelease)}${app.osVersion ? ` (${app.osVersion})` : ""}, locale ${text(app.locale)}, time zone ${text(app.timeZone)}, uptime ${text(app.uptimeSec)}s`
		},
		{
			label: "credential store",
			value: store?.error ? `error ${JSON.stringify(store.error)}` : `encryption=${encryption}${store?.backend ? ` backend=${store.backend}` : ""}`
		}
	];
};
const startupLine = (run) => {
	const took = typeof run.finishedAt === "number" && typeof run.startedAt === "number" ? ` (${run.finishedAt - run.startedAt}ms)` : "";
	return [`${clock(run.startedAt)} ${text(run.outcome)}${took}:`, ...listOf(run.steps).map((step) => [
		`${text(step.id)} ${text(step.outcome)}${typeof step.durationMs === "number" ? ` ${step.durationMs}ms` : ""}`,
		fieldsText(step.detail),
		step.error ? `error=${valueText(step.error)}` : ""
	].filter(Boolean).join(" "))].join("; ");
};
const connectionOutcome = (connection) => {
	if (connection.error) return `${connection.error.code ?? "error"} at ${text(connection.error.phase)}: ${text(connection.error.message)}`;
	if (connection.dnsError) return `DNS ${connection.dnsError.code ?? "error"}: ${text(connection.dnsError.message)}`;
	return connection.status != null ? `HTTP ${connection.status}` : connection.settled ?? "pending";
};
const connectionLine = (connection, withTarget = true) => {
	const target = withTarget ? `${connection.method ? `${connection.method} ` : ""}${text(connection.host)}${connection.path ?? ""} → ` : "";
	const remote = connection.remote?.address ? `${connection.remote.address} (v${text(connection.remote.family)})` : "no connection";
	const timing = [typeof connection.connectMs === "number" ? ` tcp=${connection.connectMs}ms` : "", typeof connection.tlsMs === "number" ? ` tls=${connection.tlsMs}ms` : ""].join("");
	const took = typeof connection.totalMs === "number" ? ` (${connection.totalMs}ms)` : "";
	const attempts = listOf(connection.attempts).length > 1 ? `; attempts: ${listOf(connection.attempts).map((attempt) => `${text(attempt.address)} v${attempt.family ?? "?"} ${text(attempt.outcome)}${attempt.error?.code ? ` ${attempt.error.code}` : ""}`).join(", ")}` : "";
	return `${withTarget ? `${clock(connection.at)} ` : ""}${target}${remote}${timing} → ${connectionOutcome(connection)}${took}${attempts}`;
};
const requestLine = (request) => {
	const outcome = request.outcome ?? {};
	const head = [
		`${clock(request.at)} ${text(request.uri)}`,
		text(outcome.settled),
		`status=${outcome.status ?? "-"}`,
		`code=${outcome.code ?? "-"}`,
		outcome.message ? `msg=${JSON.stringify(outcome.message)}` : "",
		typeof request.durationMs === "number" ? `${request.durationMs}ms` : "",
		`ip-header=${text(request.ipHeader)}`,
		`device=…${request.deviceIdTail || "-"}`,
		`MUSIC_U=${yesNo$1(request.hasMusicU)}`,
		`MUSIC_A=${yesNo$1(request.hasMusicA)}`
	].filter(Boolean).join(" ");
	const connections = listOf(request.connections).map((connection) => `${text(connection.host)} ${connectionLine(connection, false)}`);
	return connections.length > 0 ? `${head}; ↳ ${connections.join("; ↳ ")}` : head;
};
const interfacesLine = (network) => {
	if (network.error) return {
		label: "network interfaces",
		value: `error ${JSON.stringify(network.error)}`
	};
	return {
		label: "network interfaces",
		value: listOf(network.interfaces).map((item) => `${text(item.name)}: ${listOf(item.addresses).map((address) => text(address.address)).join(", ")}`).join("; ") || "none"
	};
};
const identityLine = (identity) => {
	const last = identity.lastRotatedAt == null ? "" : ` (last ${clock(identity.lastRotatedAt)}, new anonymous token=${yesNo$1(identity.lastTokenRenewed)})`;
	return {
		label: "identity",
		value: [
			`process started ${typeof identity.processStartedAt === "number" ? new Date(identity.processStartedAt).toISOString() : "?"}`,
			`deviceId=${identity.deviceId ?? "-"}`,
			`qr connection resets=${text(identity.connectionResets)}`,
			`device rotations=${text(identity.rotations)}${last}`,
			`rotation pending=${yesNo$1(identity.pendingRotation)}`
		].join(", ")
	};
};
const sessionLines = (session) => [{
	label: "session",
	value: `login cookie=${yesNo$1(session.hasLoginCookie)}, anonymous cookie=${yesNo$1(session.hasAnonymousCookie)}`
}, ...session.lastAccountCheck === void 0 ? [] : [{
	label: "last account check",
	value: session.lastAccountCheck ?? "none"
}]];
/** 把 main 入口的快照与页面的会话状态排成报告行；纯函数，便于测试。`unavailable`：去取快照失败时的那句话。 */
const formatNeteaseLoginDiagnostics = (snapshot, session, unavailable = null) => {
	if (!snapshot || typeof snapshot !== "object") return [unavailable ? {
		label: "backend diagnostics",
		value: `unavailable: ${unavailable}`
	} : {
		label: "runtime",
		value: "web (remote API, no main-process record)"
	}, ...sessionLines(session)];
	const { backend, login, identity } = snapshot;
	const startup = Array.isArray(snapshot.startup) ? snapshot.startup : null;
	const requests = listOf(login?.requests);
	const deviceTails = new Set(requests.map((request) => request.deviceIdTail).filter(Boolean));
	const lastRun = startup?.at(-1);
	const localApi = backend ? [
		text(backend.status),
		backend.port ? ` 127.0.0.1:${backend.port}` : "",
		backend.offline ? " offline" : "",
		backend.error ? ` error=${valueText(backend.error)}` : "",
		backend.updatedAt ? ` (since ${clock(backend.updatedAt)})` : ""
	].join("") : "unknown";
	return [
		{
			label: "runtime",
			value: "electron (local API)"
		},
		...appLines(snapshot.app),
		{
			label: "local api",
			value: localApi
		},
		{
			label: "startup",
			value: `anonymous token at load=${login?.startup?.anonymousTokenAtLoad ?? "unknown"}, runs=${startup?.length ?? "unknown"}, last run=${lastRun?.outcome ?? "none"}`
		},
		...startup ? section("startup runs", startup, MAX_STARTUP_RUNS, startupLine) : [{
			label: "startup runs",
			value: "unknown"
		}],
		...login ? [interfacesLine(login.network ?? { interfaces: [] })] : [{
			label: "upstream package",
			value: "not loaded (see the load step above)"
		}],
		...identity ? [identityLine(identity)] : [],
		...sessionLines(session),
		{
			label: "device ids seen in login requests",
			value: deviceTails.size
		},
		...section("login requests", requests, MAX_REQUESTS, requestLine),
		...section("other upstream connections", listOf(snapshot.connections), MAX_CONNECTIONS, (connection) => connectionLine(connection))
	];
};
/** 收集网易扫码登录的诊断行。去 main 入口取快照失败时那句错误成为报告的一行（诊断自己不能再失败）。 */
const collectNeteaseLoginDiagnostics = async (lastAccountCheck = null) => {
	const session = {
		hasLoginCookie: Boolean(readNeteaseCookie()),
		hasAnonymousCookie: Boolean(readNeteaseAnonymousCookie()),
		lastAccountCheck
	};
	if (!isNeteaseDesktop()) return formatNeteaseLoginDiagnostics(null, session);
	try {
		return formatNeteaseLoginDiagnostics(await neteaseEnv().call("diagnostics"), session);
	} catch (error) {
		return formatNeteaseLoginDiagnostics(null, session, error instanceof Error ? error.message : String(error));
	}
};
//#endregion
//#region netease/core/neteaseLoginFailure.ts
const describeNeteaseLoginFailure = (_step, error) => {
	if (isNeteaseApiUnavailable(error)) return { case: "local-service-stopped" };
	if (error instanceof Error && error.message === "NETEASE_API_OFFLINE") return { case: "unreachable" };
	if (isNeteaseNetworkFailure(error) || error instanceof TypeError) return { case: "unreachable" };
	if (error instanceof NeteaseLoginHttpError) return {
		httpStatus: error.httpStatus,
		...neteaseCheckFailure(error.answer)
	};
	return null;
};
const neteaseCheckFailure = (response) => {
	const message = response?.message || response?.msg;
	return {
		...response?.code === void 0 || response?.code === null ? {} : { code: String(response.code) },
		...message ? { message: String(message) } : {}
	};
};
//#endregion
//#region netease/core/neteaseFailure.ts
const isRefusedNeteaseAnswer = (response) => response?.code != null && Number(response.code) !== 200;
const neteaseAnswerError = (response, what) => {
	const code = Number(response?.code);
	const said = response?.message || response?.msg;
	const httpStatus = httpErrorStatusOf(response);
	const cause = {
		code,
		...said ? { message: String(said) } : {},
		...httpStatus === void 0 ? {} : { httpStatus }
	};
	return [
		301,
		401,
		403
	].includes(code) ? neteaseError("auth-required", `NetEase refused ${what}: not signed in`, cause) : neteaseError("unavailable", `NetEase refused ${what}: code ${code}`, cause);
};
const neteaseNoUrlError = (itemCode, fee) => neteaseError("not-playable", "NetEase gave no URL for this song", {
	itemCode,
	fee
});
const NO_RIGHT_CODE = -110;
const NO_RIGHT_CASES = {
	1: "subscription-required",
	4: "purchase-required"
};
const codeOf = (value) => typeof value === "number" && Number.isFinite(value) ? { code: String(value) } : {};
const describeNeteaseFailure = (_operation, error) => {
	if (isNeteaseApiUnavailable(error)) return { case: "local-service-stopped" };
	if (error instanceof Error && error.message === "NETEASE_API_OFFLINE") return { case: "unreachable" };
	if (error?.code === "NETEASE_API_BASE_MISSING") return { case: "not-configured" };
	if (isNeteaseNetworkFailure(error)) return { case: "unreachable" };
	const tagged = error?.httpStatus;
	if (!isNeteaseError(error) && typeof tagged === "number") return {
		case: "unknown",
		httpStatus: tagged
	};
	if (!isNeteaseError(error)) return null;
	const cause = error.cause;
	if (error.code === "not-playable") {
		if (Number(cause?.itemCode) === NO_RIGHT_CODE) return {
			case: NO_RIGHT_CASES[Number(cause?.fee)] ?? "entitlement-required",
			...codeOf(cause?.itemCode)
		};
		return {
			case: "no-audio",
			...codeOf(cause?.itemCode)
		};
	}
	if (cause?.httpStatus === 404 && cause.code === 404 && cause.message === "Not Found") return { case: "unknown" };
	return {
		...codeOf(cause?.code),
		...typeof cause?.message === "string" ? { message: cause.message } : {},
		...typeof cause?.httpStatus === "number" ? { httpStatus: cause.httpStatus } : {}
	};
};
//#endregion
//#region netease/core/neteaseLocalService.ts
const listeners = /* @__PURE__ */ new Set();
let current = null;
let restarting = false;
let last = {
	failed: false,
	error: null,
	restarting: false
};
let lastToldFailureAt = null;
const emit = () => {
	listeners.forEach((listener) => {
		try {
			listener();
		} catch (error) {
			console.warn("[NeteaseLocalService] a listener failed", error);
		}
	});
};
/** The backend's state as the main entry told it (a push, or the answer to a request): kept, and told on failure. */
const noteNeteaseBackendStatus = (status) => {
	current = status;
	rememberNeteaseBackendStatus(status);
	emit();
	if (status?.status !== "error" || lastToldFailureAt === (status.updatedAt ?? null)) return;
	lastToldFailureAt = status.updatedAt ?? null;
	const reason = status.error?.trim() ?? "";
	console.warn("[NeteaseLocalService] the NetEase API failed to start", reason);
	if (status.offline === true) return;
	neteaseEnv().notify?.({
		type: "error",
		text: reason ? neteaseTextKey("status.startupFailedDetail", { reason }) : neteaseTextKey("status.startupFailed"),
		...status.updatedAt ? { nonce: status.updatedAt } : {},
		durationMs: 8e3
	});
};
hearNeteaseBackendStatus((status) => noteNeteaseBackendStatus(status));
const askStatus = async () => {
	try {
		noteNeteaseBackendStatus(await neteaseEnv().call("status"));
	} catch (error) {
		console.warn("[NeteaseLocalService] could not read the NetEase API status", error);
	}
};
const neteaseLocalService = {
	subscribe(listener) {
		listeners.add(listener);
		if (listeners.size === 1) askStatus();
		return () => {
			listeners.delete(listener);
		};
	},
	getStatus() {
		const failed = current?.status === "error";
		const error = failed ? current?.error ?? null : null;
		if (last.failed !== failed || last.error !== error || last.restarting !== restarting) last = {
			failed,
			error,
			restarting
		};
		return last;
	},
	async restart() {
		restarting = true;
		emit();
		try {
			noteNeteaseBackendStatus(await neteaseEnv().call("restart"));
		} finally {
			restarting = false;
			emit();
		}
		return current?.status === "running";
	}
};
/** What the module keeps of the backend: dropped when the source is made again or stops. */
const resetNeteaseLocalService = () => {
	current = null;
	restarting = false;
	lastToldFailureAt = null;
	last = {
		failed: false,
		error: null,
		restarting: false
	};
};
//#endregion
//#region netease/core/neteaseExplore.ts
const BATCH = 12;
const SIMILAR_A_PAGE = 3;
const MAX_SIMILAR = 9;
const SIMILAR_MIN = 4;
const SONG_CHARTS = 4;
const MAX_HOME_PAGES = 6;
const HOME_PAGE = "home ";
const PART = "part ";
const HELD = "held ";
const PAGED = "paged ";
const DAILY_SONGS_ID = "netease-daily-songs";
const DAILY_PLAYLISTS_ID = "netease-daily-playlists";
const CHARTS_ID = "netease-charts";
const NEW_SONGS_ID = "netease-new-songs";
const NEW_ALBUMS = "new-albums";
const HOT_PLAYLISTS = "hot-playlists";
const CHART = "chart-";
const CHART_BLOCK = "HOMEPAGE_BLOCK_TOPLIST";
const isListeningRecord = (code, title) => /RECENT|HISTORY/.test(code) || title.startsWith("最近");
const SEEDS = "seeds";
const newMemory = () => ({
	/** Where each list read a batch at a time was left, by the list: the next read goes on from there. */
	reached: /* @__PURE__ */ new Map(),
	/**
	* What the reads before used, in the order it was used:
	* the entries a shelf handed out (with the read's batch or through its "more"), by the
	* shelf's id, and the songs asked with (`SEEDS`). A later read hands out, and asks with,
	* the others first.
	*/
	handedOut: createHandedOut(),
	/**
	* What a shelf's entries are counted against for the line a refresh logs: the entries of the
	* read before (`earlier`), by the name the shelf is counted under.
	*/
	handedLast: /* @__PURE__ */ new Map()
});
const newRead = (number, memory) => ({
	number,
	/** The memory this read orders its shelves by and writes what it hands out to (see `hadAccount`). */
	memory,
	/** The shelves of the home page that stand: their ids, and each block's code with its heading. */
	blockIds: /* @__PURE__ */ new Set(),
	blocks: /* @__PURE__ */ new Set(),
	/** NetEase's token for the blocks after the ones read, and how many further pages of them were read. */
	homeCursor: void 0,
	homePages: 0,
	/** NetEase's charts, asked for once in a read. */
	charts: void 0,
	/** Each list read whole and each home block, by its shelf's id, in the order this read hands it out in: the shelf's batch, then what its "more" goes on with. */
	held: /* @__PURE__ */ new Map(),
	/** The songs a shelf may still be made of, the ones to ask with first at the front. */
	seeds: [],
	/** Every song that was put among them: a song is asked with once in a read. */
	known: /* @__PURE__ */ new Set(),
	/** How many were asked with. */
	asked: 0,
	/** The songs on a shelf of similar songs: a song is on one of them in a read. */
	onShelf: /* @__PURE__ */ new Set()
});
const present = (value) => value != null;
const wordsOf = (error) => errorMessage(error);
const keyOf = (item) => item.kind === "collection" ? `${item.collection.type}:${item.collection.id}` : `song:${item.song.id}`;
const countOf = (sections) => sections.reduce((count, section) => count + section.items.length, 0);
/** The rows of a list in an answer that name something: an id and a name. */
const rowsOf = (list) => Array.isArray(list) ? list.filter((row) => row && row.id && row.name) : [];
const blocksIn = (answer) => Array.isArray(answer?.data?.blocks) ? answer.data.blocks : [];
/** NetEase's token for the blocks after an answer's own; none where it says the page ends there. */
const cursorIn = (answer) => {
	const cursor = answer?.data?.cursor;
	if (!answer?.data?.hasMore || !cursor) return void 0;
	return typeof cursor === "string" ? cursor : JSON.stringify(cursor);
};
const songsOf = (items) => items.flatMap((item) => item.kind === "song" ? [{
	id: item.song.id,
	name: item.song.title
}] : []);
/** What arrived of the requests `asked`, each in its place, null for one that failed. Fails when none of them arrived. */
const arrivedOf = async (what, asked) => {
	const answers = await Promise.allSettled(asked);
	const failed = answers.filter((answer) => answer.status === "rejected");
	if (failed.length > 0 && failed.length === answers.length) throw failed[0].reason;
	failed.forEach((answer) => console.warn(`[Netease] Explore page: part of ${what} could not be read (${wordsOf(answer.reason)}); the page goes on without it`));
	return answers.map((answer) => answer.status === "fulfilled" ? answer.value : null);
};
const createNeteaseExplore = (normalize) => {
	let reads = 0;
	let memory = newMemory();
	let page = newRead(0, memory);
	let lastRead = Promise.resolve();
	let shelvesMade = 0;
	let hadAccount;
	const stamp = (read, words) => stampCursor(read.number, words);
	/** What a cursor says, where it is of the read on screen; null for one of a read before. */
	const wordsIn = (cursor) => cursorWords(cursor, page.number);
	const songItem = (raw) => ({
		kind: "song",
		song: normalize.song(raw)
	});
	const playlistItem = (raw) => ({
		kind: "collection",
		collection: normalize.collection({
			id: raw.id,
			name: raw.name,
			coverImgUrl: raw.coverImgUrl ?? raw.picUrl,
			description: raw.description ?? raw.copywriter,
			trackCount: raw.trackCount,
			playCount: raw.playCount ?? raw.playcount,
			creator: raw.creator
		})
	});
	const albumItem = (raw) => ({
		kind: "collection",
		collection: normalize.collection({
			id: raw.id,
			name: raw.name,
			picUrl: raw.picUrl,
			artists: raw.artists,
			size: raw.size,
			publishTime: raw.publishTime
		}, "album")
	});
	const chartItem = (raw) => ({
		...playlistItem(raw),
		...typeof raw.updateFrequency === "string" && raw.updateFrequency ? { subtitle: raw.updateFrequency } : {}
	});
	/** One entry of a home block: a song, a playlist or an album. Null for anything else NetEase puts there (a podcast, a video, a digital album on sale, a link). */
	const itemOf = (resource) => {
		const cover = resource.uiElement?.image?.imageUrl || void 0;
		const info = resource.resourceExtInfo ?? {};
		if (resource.resourceType === "song") {
			const raw = info.songData ?? info.song;
			if (!raw) return null;
			const song = normalize.song({
				...raw,
				privilege: info.songPrivilege ?? raw.privilege
			});
			if (!Number(song.id)) return null;
			return {
				kind: "song",
				song: !song.album || song.album.coverUrl || !cover ? song : {
					...song,
					album: {
						...song.album,
						coverUrl: cover
					}
				}
			};
		}
		const id = Number(resource.resourceId);
		const name = resource.uiElement?.mainTitle?.title;
		if (!Number.isFinite(id) || id <= 0 || !name) return null;
		if (resource.resourceType === "list") return {
			kind: "collection",
			collection: normalize.collection({
				id,
				name,
				coverImgUrl: cover,
				playCount: info.playCount
			})
		};
		if (resource.resourceType === "album") return {
			kind: "collection",
			collection: normalize.collection({
				id,
				name,
				picUrl: cover,
				artists: info.artists
			}, "album")
		};
		return null;
	};
	/**
	* The blocks of NetEase's home page as shelves, in NetEase's order and under its headings.
	* Left out: the block of charts, NetEase's record of the account's listening, a block with
	* nothing the app shows, and one that stands already (`taken`: the same code under the same
	* heading). A shelf's id is its block's code, so the same block is the same shelf in every read.
	*/
	const shelvesOf = (blocks, taken) => {
		const shelves = [];
		const leftOut = [];
		for (const block of blocks) {
			const code = block.blockCode ?? "";
			const title = block.uiElement?.subTitle?.title || block.uiElement?.mainTitle?.title || "";
			if (code === CHART_BLOCK) {
				leftOut.push(`${code} (the charts are read from NetEase's list of them)`);
				continue;
			}
			if (isListeningRecord(code, title)) {
				leftOut.push(`${code} (the account's own listening)`);
				continue;
			}
			if (taken.blocks.has(`${code} ${title}`)) {
				leftOut.push(`${code} (stands already)`);
				continue;
			}
			const met = /* @__PURE__ */ new Set();
			const items = (block.creatives ?? []).flatMap((creative) => creative.resources ?? []).map(itemOf).filter(present).filter((item) => {
				if (met.has(keyOf(item))) return false;
				met.add(keyOf(item));
				return true;
			});
			if (items.length === 0) {
				leftOut.push(`${code} (nothing the app shows)`);
				continue;
			}
			let id = `netease-block-${code}`;
			for (let count = 2; taken.blockIds.has(id); count += 1) id = `netease-block-${code}-${count}`;
			taken.blockIds.add(id);
			taken.blocks.add(`${code} ${title}`);
			shelves.push({
				id,
				title,
				items
			});
		}
		return {
			shelves,
			leftOut
		};
	};
	/**
	* Logs, for the shelf `id`, how many of the entries it hands out in this read it did not hand
	* out in the read before: `[Netease] Explore refresh: <shelf id> <new>/<handed>`. Nothing in a
	* shelf's first read. The shelves of similar songs are other shelves in every read, so they
	* are counted under one name (`countedAs`), against all of them in the read before.
	*/
	const noteHandedOut = (read, id, items, countedAs = id) => {
		const keys = items.map(keyOf);
		const last = read.memory.handedLast.get(countedAs);
		const now = last?.read === read.number ? last : {
			read: read.number,
			keys: /* @__PURE__ */ new Set(),
			earlier: last?.keys
		};
		keys.forEach((key) => now.keys.add(key));
		read.memory.handedLast.set(countedAs, now);
		const { earlier } = now;
		if (earlier) console.log(`[Netease] Explore refresh: ${id} ${keys.filter((key) => !earlier.has(key)).length}/${keys.length}`);
	};
	/** What the "more" of the shelf `id` showed is among what it handed out in this read: the line the next read logs counts against it too. */
	const noteShownFurther = (read, id, items) => {
		const noted = read.memory.handedLast.get(id);
		if (noted?.read === read.number) items.forEach((item) => noted.keys.add(keyOf(item)));
	};
	/**
	* One batch of the shelf `id` out of all NetEase has under it now (`all`): the entries the
	* shelf has not handed out yet first, then the ones it handed out longest ago. So a list that
	* stays the same is gone through to its end before its first entries come again, and hands
	* out the same batch twice in a row only where it is no longer than one or its "more" showed
	* all of it; of what NetEase picks anew, the entries the shelf has not had come first.
	* Where the list is longer than the batch, the rest stays with the read in that order behind
	* the shelf's cursor: its "more" goes on with it (`getSectionItems`).
	*/
	const handOut = (read, id, listed) => {
		const all = [...new Map(listed.map((item) => [keyOf(item), item])).values()];
		const inTurn = read.memory.handedOut.inTurn(id, all, keyOf);
		const items = inTurn.slice(0, BATCH);
		read.memory.handedOut.note(id, items.map(keyOf));
		read.held.set(id, inTurn);
		noteHandedOut(read, id, items);
		return {
			items,
			...inTurn.length > BATCH ? { moreCursor: stamp(read, `${HELD}${BATCH} ${id}`) } : {}
		};
	};
	/** A shelf of a list that was read whole: one batch of it, and a cursor where it holds more (see `handOut`). */
	const listShelf = (read, id, title, all) => all.length > 0 ? {
		id,
		title,
		...handOut(read, id, all)
	} : null;
	/** A batch of the list `key` from `offset`, and whether NetEase has more of it after them. */
	const readPaged = async (key, offset) => {
		if (key === NEW_ALBUMS) {
			const answer = await neteaseApi.getNewAlbums(BATCH, offset);
			const items = rowsOf(answer?.albums).map(albumItem);
			return {
				items,
				hasMore: offset + items.length < Number(answer?.total ?? 0)
			};
		}
		if (key === HOT_PLAYLISTS) {
			const answer = await neteaseApi.getHotPlaylists(BATCH, offset);
			return {
				items: rowsOf(answer?.playlists).map(playlistItem),
				hasMore: Boolean(answer?.more)
			};
		}
		const answer = await neteaseApi.getPlaylistTracks(Number(key.slice(6)), BATCH, offset);
		const items = rowsOf(answer?.songs).map(songItem);
		return {
			items,
			hasMore: items.length === BATCH
		};
	};
	/**
	* A shelf of the list `key`: the batch after the last one the read before handed out (itself,
	* or through the shelf's "more"), and the list's first batch again once its last was handed
	* out. With a cursor for the batch after it, where the list goes on.
	*/
	const pagedShelf = async (read, key, title) => {
		let from = read.memory.reached.get(key) ?? 0;
		let batch = await readPaged(key, from);
		if (batch.items.length === 0 && from > 0) {
			from = 0;
			batch = await readPaged(key, 0);
		}
		const next = from + batch.items.length;
		const goesOn = batch.hasMore && batch.items.length > 0;
		read.memory.reached.set(key, goesOn ? next : 0);
		if (batch.items.length === 0) return null;
		noteHandedOut(read, `netease-${key}`, batch.items);
		return {
			id: `netease-${key}`,
			title,
			items: batch.items,
			...goesOn ? { moreCursor: stamp(read, `${PAGED}${next} ${key}`) } : {}
		};
	};
	const chartsOf = (read) => {
		if (!read.charts) {
			read.charts = neteaseApi.getToplists().then((answer) => rowsOf(answer?.list));
			read.charts.catch(() => {
				read.charts = void 0;
			});
		}
		return read.charts;
	};
	const addSeeds = (read, songs) => {
		for (const song of songs) {
			if (!song.name || !Number.isFinite(Number(song.id)) || read.known.has(song.id)) continue;
			read.known.add(song.id);
			read.seeds.push(song);
		}
	};
	const takeSeeds = (read, count) => {
		const taken = read.memory.handedOut.inTurn(SEEDS, read.seeds, (seed) => seed.id).slice(0, Math.min(count, MAX_SIMILAR - read.asked));
		read.seeds = read.seeds.filter((seed) => !taken.includes(seed));
		read.memory.handedOut.note(SEEDS, taken.map((seed) => seed.id));
		read.asked += taken.length;
		return taken;
	};
	const similarSongs = async (read, seedId) => {
		const answer = await neteaseApi.getSimilarSongs(Number(seedId));
		const found = rowsOf(answer.songs).map(normalize.song);
		const met = /* @__PURE__ */ new Set([seedId]);
		const songs = found.filter((song) => {
			const id = song.id;
			if (met.has(id) || read.onShelf.has(id)) return false;
			met.add(id);
			return true;
		});
		if (songs.length >= SIMILAR_MIN) songs.forEach((song) => read.onShelf.add(song.id));
		return songs;
	};
	/** A shelf of the songs like `seed`; null where they could not be read, or too few of them are on no other shelf. */
	const similarShelf = async (read, seed) => {
		try {
			const songs = await similarSongs(read, seed.id);
			if (songs.length < SIMILAR_MIN) {
				console.log(`[Netease] Explore songs like ${seed.id}: ${songs.length} on no other shelf, too few for a shelf`);
				return null;
			}
			console.log(`[Netease] Explore songs like ${seed.id}: a shelf of ${songs.length} songs`);
			const shelf = {
				id: `netease-similar-${++shelvesMade}`,
				title: neteaseTextKey("explore.similar", { name: seed.name }),
				items: songs.map((song) => ({
					kind: "song",
					song
				})),
				changesWithRead: true
			};
			noteHandedOut(read, shelf.id, shelf.items, "netease-similar");
			return shelf;
		} catch (error) {
			console.warn(`[Netease] Explore songs like ${seed.id} could not be read (${wordsOf(error)}); the page goes on without them`);
			return null;
		}
	};
	const similarPart = async (read) => (await Promise.all(takeSeeds(read, SIMILAR_A_PAGE).map((seed) => similarShelf(read, seed)))).filter(present);
	const newPart = async (read) => (await arrivedOf("the new songs and albums", [neteaseApi.getNewSongs().then((answer) => listShelf(read, NEW_SONGS_ID, neteaseTextKey("explore.newSongs"), rowsOf(answer?.songs).map(songItem))), pagedShelf(read, NEW_ALBUMS, neteaseTextKey("explore.newAlbums"))])).filter(present);
	const chartsPart = async (read) => {
		const charts = await chartsOf(read);
		const official = charts.filter((chart) => chart.ToplistType);
		const shelves = (official.length > 0 ? official : charts).slice(0, SONG_CHARTS).map((chart) => pagedShelf(read, `${CHART}${chart.id}`, String(chart.name)));
		return (await arrivedOf("the songs of the charts", shelves)).filter(present);
	};
	const playlistsPart = async (read) => [await pagedShelf(read, HOT_PLAYLISTS, neteaseTextKey("explore.hotPlaylists"))].filter(present);
	const PARTS = [
		similarPart,
		newPart,
		similarPart,
		chartsPart,
		similarPart,
		playlistsPart
	];
	const madeHere = async (read, from) => {
		for (let index = from; index < PARTS.length; index += 1) {
			const sections = await PARTS[index](read);
			if (read !== page) return { sections: [] };
			if (sections.length === 0) continue;
			console.log(`[Netease] Explore page (shelves made here, part ${index + 1} of ${PARTS.length}): ${sections.length} shelves, ${countOf(sections)} entries; ${read.asked} of ${MAX_SIMILAR} songs asked with, ${read.seeds.length} more to ask with`);
			return {
				sections,
				...index + 1 < PARTS.length ? { nextCursor: stamp(read, `${PART}${index + 1}`) } : {}
			};
		}
		return { sections: [] };
	};
	const firstPage = async (listened) => {
		const signedIn = neteaseApi.hasAccountSession();
		if (hadAccount !== void 0 && hadAccount !== signedIn) {
			memory = newMemory();
			console.log(`[Netease] Explore page: read ${signedIn ? "for an account after a guest" : "for a guest after an account"}; what the shelves handed out before is forgotten`);
		}
		hadAccount = signedIn;
		const read = newRead(++reads, memory);
		const [home, charts, daily, lists] = await arrivedOf("the first page", [
			neteaseApi.getHomeBlocks(),
			chartsOf(read),
			...signedIn ? [neteaseApi.getDailyRecommendedSongs(), neteaseApi.getDailyRecommendedPlaylists()] : []
		]);
		const { shelves, leftOut } = shelvesOf(blocksIn(home), read);
		const blocks = shelves.map((shelf) => ({
			...shelf,
			...handOut(read, shelf.id, shelf.items)
		}));
		read.homeCursor = cursorIn(home);
		const dailySongs = rowsOf(daily?.songs).map(songItem);
		const sections = [
			listShelf(read, DAILY_SONGS_ID, neteaseTextKey("explore.dailySongs"), dailySongs),
			...blocks,
			listShelf(read, DAILY_PLAYLISTS_ID, neteaseTextKey("explore.dailyPlaylists"), rowsOf(lists?.recommend).map(playlistItem)),
			listShelf(read, CHARTS_ID, neteaseTextKey("explore.charts"), (charts ?? []).map(chartItem))
		].filter(present);
		const played = listened.filter((song) => song.variant !== "cloud");
		addSeeds(read, [
			...played.map((song) => ({
				id: song.id,
				name: song.title
			})),
			...songsOf(dailySongs),
			...songsOf(shelves.flatMap((shelf) => shelf.items))
		]);
		page = read;
		const account = signedIn ? `signed in: ${dailySongs.length} daily songs (code ${daily?.code ?? "none"}), ${rowsOf(lists?.recommend).length} daily playlists (code ${lists?.code ?? "none"})` : "a guest: the daily songs and playlists are not asked for";
		console.log(`[Netease] Explore page: ${sections.length} shelves, ${countOf(sections)} entries; ${account}; ${blocks.length} of ${blocksIn(home).length} home blocks (code ${home?.code ?? "none"})${leftOut.length > 0 ? `, left out: ${leftOut.join(", ")}` : ""}; ${(charts ?? []).length} charts; further home blocks: ${read.homeCursor ? "yes" : "no"}`);
		return {
			sections,
			nextCursor: stamp(read, read.homeCursor ? `${HOME_PAGE}1` : `${PART}0`),
			refreshReadsAnew: true
		};
	};
	const furtherHome = async (read) => {
		while (read.homeCursor) {
			const asked = read.homeCursor;
			try {
				const answer = await neteaseApi.getHomeBlocks(asked);
				if (read !== page) return { sections: [] };
				const { shelves, leftOut } = shelvesOf(blocksIn(answer), read);
				const next = cursorIn(answer);
				read.homePages += 1;
				read.homeCursor = next !== asked && read.homePages < MAX_HOME_PAGES ? next : void 0;
				addSeeds(read, songsOf(shelves.flatMap((shelf) => shelf.items)));
				const sections = shelves.map((shelf) => ({
					...shelf,
					...handOut(read, shelf.id, shelf.items)
				}));
				console.log(`[Netease] Explore page (further home blocks, page ${read.homePages}): ${sections.length} of ${blocksIn(answer).length} blocks (code ${answer?.code ?? "none"}), ${countOf(sections)} entries${leftOut.length > 0 ? `, left out: ${leftOut.join(", ")}` : ""}`);
				if (sections.length > 0) return {
					sections,
					nextCursor: stamp(read, read.homeCursor ? `${HOME_PAGE}${read.homePages + 1}` : `${PART}0`)
				};
			} catch (error) {
				console.warn(`[Netease] Explore page: the further home blocks could not be read (${wordsOf(error)}); the page goes on without them`);
				read.homeCursor = void 0;
			}
		}
		return madeHere(read, 0);
	};
	return {
		async getFeed(cursor, listened = []) {
			if (!cursor) {
				const answer = lastRead.then(() => firstPage(listened), () => firstPage(listened));
				lastRead = answer.catch(() => void 0);
				return answer;
			}
			const read = page;
			const words = wordsIn(cursor);
			if (words === null) {
				console.log("[Netease] Explore page: further shelves asked for with a cursor of a read before; none given");
				return { sections: [] };
			}
			if (words.startsWith(HOME_PAGE)) return read.homeCursor ? furtherHome(read) : madeHere(read, 0);
			if (words.startsWith(PART)) return madeHere(read, Number(words.slice(5)) || 0);
			return { sections: [] };
		},
		async getSectionItems(cursor) {
			const read = page;
			const words = wordsIn(cursor);
			if (words === null) {
				console.log("[Netease] Explore shelf: further entries asked for with a cursor of a read before; none given");
				return { items: [] };
			}
			const placed = (rest) => {
				const at = rest.indexOf(" ");
				return [Number(rest.slice(0, at)) || 0, rest.slice(at + 1)];
			};
			if (words.startsWith(HELD)) {
				const [place, id] = placed(words.slice(5));
				const held = read.held.get(id) ?? [];
				const end = place + BATCH;
				const items = held.slice(place, end);
				read.memory.handedOut.note(id, items.map(keyOf));
				noteShownFurther(read, id, items);
				console.log(`[Netease] Explore shelf ${id}: ${items.length} further entries from place ${place}, ${Math.max(0, held.length - end)} after them`);
				return {
					items,
					...end < held.length ? { moreCursor: stamp(read, `${HELD}${end} ${id}`) } : {}
				};
			}
			if (words.startsWith(PAGED)) {
				const [offset, key] = placed(words.slice(6));
				const batch = await readPaged(key, offset);
				if (read !== page) return { items: [] };
				const next = offset + batch.items.length;
				const goesOn = batch.hasMore && batch.items.length > 0;
				read.memory.reached.set(key, goesOn ? next : 0);
				noteShownFurther(read, `netease-${key}`, batch.items);
				console.log(`[Netease] Explore shelf netease-${key}: ${batch.items.length} further entries from place ${offset}${goesOn ? "" : ", the last of the list"}`);
				return {
					items: batch.items,
					...goesOn ? { moreCursor: stamp(read, `${PAGED}${next} ${key}`) } : {}
				};
			}
			return { items: [] };
		}
	};
};
//#endregion
//#region netease/core/neteaseRaw.ts
const read = (extra = {}) => ({
	access: "read",
	...extra
});
const write = (extra = {}) => ({
	access: "write",
	...extra
});
const DENIED = { access: "denied" };
const NETEASE_RAW_ENDPOINTS = Object.freeze({
	user_record: read({ selfParam: "uid" }),
	listen_data_total: read(),
	listen_data_realtime_report: read(),
	listen_data_report: read(),
	listen_data_today_song: read(),
	listen_data_song_play_rank: read(),
	listen_data_year_report: read(),
	summary_annual: read({ pathParams: ["year"] }),
	record_recent_song: read(),
	recent_listen_list: read(),
	user_detail: read({
		selfParam: "uid",
		pathParams: ["uid"]
	}),
	user_subcount: read(),
	user_level: read(),
	user_follows: read({
		selfParam: "uid",
		pathParams: ["uid"]
	}),
	user_followeds: read({
		selfParam: "uid",
		pathParams: ["uid"]
	}),
	user_playlist: read({
		selfParam: "uid",
		omni: "getUserPlaylists"
	}),
	likelist: read({
		selfParam: "uid",
		omni: "getLikedSongIds"
	}),
	song_like_check: read({ omni: "isSongLiked" }),
	user_cloud: read({ omni: "getCloudCollection" }),
	song_detail: read({ omni: "getSongDetail" }),
	song_url_v1: read({ omni: "getAudioSource" }),
	lyric: read({ omni: "getLyrics" }),
	lyric_new: read({ omni: "getLyrics" }),
	song_wiki_summary: read(),
	simi_song: read(),
	comment_music: read({ pathParams: ["id"] }),
	comment_hot: read({ pathParams: ["id"] }),
	playlist_detail: read({ omni: "getCollectionDetail" }),
	playlist_track_all: read({ omni: "getCollectionTracks" }),
	album: read({
		omni: "getAlbumDetail",
		pathParams: ["id"]
	}),
	artist_detail: read({ omni: "getArtistDetail" }),
	artist_desc: read(),
	artist_songs: read({ omni: "getArtistSongs" }),
	artist_album: read({
		omni: "getArtistAlbums",
		pathParams: ["id"]
	}),
	toplist: read(),
	toplist_detail: read(),
	search: read({ omni: "searchSongs" }),
	cloudsearch: read({ omni: "searchSongs" }),
	recommend_songs: read({ omni: "getDailySongs" }),
	personal_fm: read({ omni: "getPersonalFm" }),
	history_recommend_songs: read({ omni: "getRecommendationHistoryDates" }),
	history_recommend_songs_detail: read({ omni: "getRecommendationHistorySongs" }),
	recommend_category_configs: read({ omni: "getDailyStyleGroups" }),
	recommend_category_songs: read({ omni: "getDailyStyleSongs" }),
	like: write({ omni: "toggleSongLike" }),
	playlist_tracks: write({ omni: "updateCollectionTracks" }),
	playlist_create: write({ omni: "createPlaylistWithSong" }),
	playlist_subscribe: write({ omni: "subscribe" }),
	album_sub: write({ omni: "subscribe" }),
	playlist_name_update: write(),
	playlist_desc_update: write(),
	playlist_tags_update: write(),
	artist_sub: write(),
	follow: write({ pathParams: ["id"] }),
	scrobble: write({ omni: "reportPlayback" }),
	recommend_songs_dislike: write({ omni: "dislikeSong" }),
	recommend_category_set: write({ omni: "setDailyStyle" }),
	fm_trash: write(),
	daily_signin: write(),
	login: DENIED,
	login_cellphone: DENIED,
	login_qr_key: DENIED,
	login_qr_create: DENIED,
	login_qr_check: DENIED,
	login_refresh: DENIED,
	login_status: DENIED,
	logout: DENIED,
	register_anonimous: DENIED,
	register_cellphone: DENIED,
	register_checktoken_v2: DENIED,
	register_checktoken_v3: DENIED,
	register_neapikey: DENIED,
	register_xeapikey: DENIED,
	captcha_sent: DENIED,
	captcha_sent_v1: DENIED,
	captcha_safe_sent: DENIED,
	captcha_verify: DENIED,
	cellphone_existence_check: DENIED,
	nickname_check: DENIED,
	activate_init_profile: DENIED,
	rebind: DENIED,
	user_account: DENIED,
	user_binding: DENIED,
	user_bindingcellphone: DENIED,
	user_replacephone: DENIED,
	user_update: DENIED,
	device_list: DENIED,
	device_kickoff: DENIED,
	api: DENIED,
	batch: DENIED,
	decrypt: DENIED,
	eapi_decrypt: DENIED
});
const RESERVED_PARAMS = Object.freeze([
	"cookie",
	"crypto",
	"ua",
	"proxy",
	"realIP",
	"randomCNIP",
	"e_r",
	"domain",
	"checkToken",
	"headers",
	"timeout"
]);
const CREDENTIAL_FIELDS = Object.freeze([
	"MUSIC_U",
	"MUSIC_A",
	"MUSIC_R_T",
	"MUSIC_A_T",
	"NMTID",
	"__remember_me"
]);
const SPECIAL_ROUTES = {
	daily_signin: "/daily_signin",
	fm_trash: "/fm_trash",
	personal_fm: "/personal_fm"
};
const neteaseRouteOf = (endpoint) => SPECIAL_ROUTES[endpoint] ?? `/${endpoint.replace(/_/g, "/")}`;
const neteaseRawQuery = (params) => Object.entries(params).filter(([, value]) => value !== null).map(([name, value]) => `${encodeURIComponent(name)}=${encodeURIComponent(typeof value === "object" ? JSON.stringify(value) : String(value))}`).join("&");
const DIGITS = /^\d{1,20}$/;
const isPathValue = (value) => typeof value === "number" && Number.isSafeInteger(value) && value >= 0 || typeof value === "string" && DIGITS.test(value);
const checkParams = (endpoint, params) => {
	const bad = (Object.hasOwn(NETEASE_RAW_ENDPOINTS, endpoint) ? NETEASE_RAW_ENDPOINTS[endpoint] : null)?.pathParams?.find((name) => params[name] !== void 0 && params[name] !== null && !isPathValue(params[name]));
	return bad === void 0 ? null : `"${bad}" must be a non-negative integer (digits only)`;
};
const RATE_LIMITED_CODE = 405;
const request = async (endpoint, params, signal) => {
	let answer;
	try {
		answer = await requestNeteaseRoute(neteaseRouteOf(endpoint), neteaseRawQuery(params), signal);
	} catch (error) {
		if (isNeteaseError(error) || error?.name === "AbortError") throw error;
		const unconfigured = describeNeteaseFailure("collection", error)?.case === "not-configured";
		throw neteaseError(unconfigured ? "unsupported" : "network", `NetEase raw request ${endpoint} failed`, error);
	}
	const code = Number(answer?.code);
	if ([
		301,
		401,
		403
	].includes(code)) throw neteaseAnswerError(answer, endpoint);
	if (code === RATE_LIMITED_CODE || httpErrorStatusOf(answer) === 429) throw neteaseEnv().error("unavailable", `NetEase refused ${endpoint}: too many requests`, {
		cause: { code },
		httpStatus: 429
	});
	return answer;
};
const neteaseRaw = {
	backend: Object.freeze({
		name: "@neteasecloudmusicapienhanced/api",
		version: "4.41.1"
	}),
	reservedParams: RESERVED_PARAMS,
	credentialFields: CREDENTIAL_FIELDS,
	describeEndpoint: (endpoint) => Object.hasOwn(NETEASE_RAW_ENDPOINTS, endpoint) ? NETEASE_RAW_ENDPOINTS[endpoint] : null,
	checkParams,
	request
};
//#endregion
//#region netease/core/neteaseCovers.ts
const NETEASE_COVER_HOST_PATTERN = /^p\d+\.music\.126\.net$/i;
/** The picture hosts covers@1 knows: every host under 126.net, as the host's rule took them. */
const NETEASE_COVER_HOSTS = ["*.126.net"];
const parseSize = (value) => {
	const size = Number((value ?? "").split(/[xy]/i)[0]);
	return Number.isFinite(size) && size > 0 ? size : null;
};
const isNeteasePicture = (url) => url.hostname.endsWith(".126.net");
const neteaseCovers = {
	hosts: NETEASE_COVER_HOSTS,
	sized: (url, size) => isNeteasePicture(url) ? `${url.origin}${url.pathname}?param=${size}y${size}` : null,
	identity: (url) => NETEASE_COVER_HOST_PATTERN.test(url.hostname) ? `netease:${url.pathname}` : null,
	original: (url) => {
		if (!isNeteasePicture(url) || !url.searchParams.has("param")) return null;
		url.searchParams.delete("param");
		return url.toString();
	},
	requestedSize: (url) => isNeteasePicture(url) ? parseSize(url.searchParams.get("param")) : void 0
};
//#endregion
//#region netease/core/neteaseFmCatalog.ts
const CATEGORIES = [
	"mood",
	"activity",
	"genre",
	"language"
];
const SCENES = [
	[
		"NIGHT_EMO",
		"mood",
		"shanggan",
		"sg"
	],
	[
		"CURE",
		"mood",
		"zhiyu",
		"zy"
	],
	[
		"CHEERFUL",
		"mood",
		"huankuai",
		"hk"
	],
	[
		"LYRICAL",
		"mood",
		"shuqing",
		"sq"
	],
	[
		"INSPIRATIONAL",
		"mood",
		"lizhi",
		"lz"
	],
	[
		"RELAX",
		"mood",
		"fangsong",
		"fs"
	],
	[
		"SWEET",
		"mood",
		"qingge",
		"qg"
	],
	[
		"EXERCISE",
		"activity",
		"yundong",
		"yd"
	],
	[
		"FOCUS",
		"activity",
		"zhuanzhu",
		"zz"
	],
	[
		"SLEEP_HELP",
		"activity",
		"zhumian",
		"zm"
	],
	[
		"TAKE_SHOWER",
		"activity",
		"xizao",
		"xz"
	],
	[
		"COMMUTE",
		"activity",
		"chuxing",
		"cx"
	],
	[
		"COFFEE_SHOP",
		"activity",
		"kafeiguan",
		"kfg"
	],
	[
		"GAMES",
		"activity",
		"youxi",
		"yx"
	],
	[
		"DANCE",
		"activity",
		"wudao",
		"wd"
	],
	[
		"RAINY",
		"activity",
		"yutian",
		"yt"
	],
	[
		"RHYTHM_BLUES",
		"genre",
		"rb",
		"randb"
	],
	[
		"RAP",
		"genre",
		"shuochang",
		"sc"
	],
	[
		"K_POP",
		"genre",
		"kpop"
	],
	[
		"ELECTRONIC",
		"genre",
		"dianyin",
		"dy"
	],
	[
		"ROCK",
		"genre",
		"yaogun",
		"yg"
	],
	[
		"FOLK",
		"genre",
		"minyao",
		"my"
	],
	[
		"GUDIAN",
		"genre",
		"gudian",
		"gd"
	],
	[
		"JAZZ",
		"genre",
		"jueshi",
		"js"
	],
	[
		"BLUE",
		"genre",
		"landiao",
		"ld"
	],
	[
		"PUNK",
		"genre",
		"fangke",
		"fk"
	],
	[
		"COUNTRY",
		"genre",
		"xiangcunyue",
		"xcy"
	],
	[
		"LIGHT",
		"genre",
		"qingyinyue",
		"qyy"
	],
	[
		"GUOFENG",
		"genre",
		"guofeng",
		"gf"
	],
	[
		"MANYAO",
		"genre",
		"manyao",
		"manyaodj",
		"my"
	],
	[
		"MUSICAL",
		"genre",
		"yinyueju",
		"yyj"
	],
	[
		"ACG",
		"genre",
		"erciyuan",
		"ecy"
	],
	[
		"JINGDIAN",
		"genre",
		"jingdian",
		"jd"
	],
	[
		"ORIGINAL_MUSICIAL",
		"genre",
		"baozangyuanchuang",
		"bzyc"
	],
	[
		"YINGSHI",
		"genre",
		"yingshi",
		"ys"
	],
	[
		"CHINESE",
		"language",
		"huayu",
		"hy"
	],
	[
		"ENGLISH",
		"language",
		"oumei",
		"om"
	],
	[
		"YUEYU",
		"language",
		"yueyu",
		"yy"
	],
	[
		"JAPANESE",
		"language",
		"riyu",
		"ry"
	],
	[
		"FRANCH",
		"language",
		"fayu",
		"fy"
	],
	[
		"LATIN",
		"language",
		"lading",
		"ld"
	],
	[
		"GLOBAL",
		"language",
		"quanqiu",
		"qq"
	]
];
SCENES.map(([id]) => id);
/** The whole catalogue: every standard mode, the scenes of SCENE_RCMD and their categories. */
const neteaseFmCatalog = () => ({
	modes: personalFmModes([
		"DEFAULT",
		"FAMILIAR",
		"EXPLORE",
		"PUZZLE_MODE_RCMD",
		"SCENE_RCMD"
	], (id) => neteaseTextKey(`fm.mode.${id}`)),
	scenes: SCENES.map(([id, category, ...keywords]) => ({
		id,
		category,
		label: neteaseTextKey(`fm.scene.${id}`),
		keywords
	})),
	categories: CATEGORIES.map((id) => ({
		id,
		label: neteaseTextKey(`fm.category.${id}`)
	}))
});
//#endregion
//#region netease/core/neteaseSelfCheck.ts
const WEB_PROBE_TIMEOUT_MS = 8e3;
const isLoopbackHost = (hostname) => hostname === "localhost" || hostname.endsWith(".localhost") || /^127\./.test(hostname) || hostname === "[::1]" || hostname === "::1";
const MOBILE_UA = /Android|iPhone|iPad|iPod/i;
/**
* API 地址指向本机却不可能有 API 服务：页面不在本机上，或者跑在手机上。常见于照抄 .env.example 的
* http://localhost:3000 再部署或打包。这时 no-cors 探测可能拿到本机别的服务的不透明响应，被当成可达，所以先单独判断。
*/
const isMisplacedLoopbackApi = (remoteBase) => {
	if (typeof window === "undefined") return false;
	try {
		const api = new URL(remoteBase, window.location.href);
		if (!isLoopbackHost(api.hostname)) return false;
		const userAgent = typeof navigator === "undefined" ? "" : navigator.userAgent;
		return !isLoopbackHost(window.location.hostname) || MOBILE_UA.test(userAgent);
	} catch {
		return false;
	}
};
const probeRemoteApi = async (remoteBase) => {
	const startedAt = Date.now();
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), WEB_PROBE_TIMEOUT_MS);
	let probe;
	try {
		if (isMisplacedLoopbackApi(remoteBase)) throw Object.assign(/* @__PURE__ */ new Error("API address points to this device (localhost); no API service runs here"), { code: "ELOOPBACK" });
		probe = {
			ok: true,
			httpStatus: (await fetch(`${remoteBase.replace(/\/$/, "")}/`, {
				mode: "no-cors",
				cache: "no-store",
				signal: controller.signal
			})).status || null,
			durationMs: Date.now() - startedAt,
			error: null
		};
	} catch (error) {
		probe = {
			ok: false,
			httpStatus: null,
			durationMs: Date.now() - startedAt,
			error: {
				code: error instanceof DOMException && error.name === "AbortError" ? "ETIMEDOUT" : error?.code === "ELOOPBACK" ? "ELOOPBACK" : null,
				message: error instanceof Error ? error.message : String(error)
			}
		};
	} finally {
		clearTimeout(timer);
	}
	return {
		runtime: "web",
		startedAt,
		durationMs: Date.now() - startedAt,
		backend: {
			status: "remote",
			port: null,
			error: null,
			probe,
			url: remoteBase
		},
		proxy: null,
		hosts: []
	};
};
/** 此刻能不能自检：桌面版总能；网页版要配置了远端 API。 */
const canRunNeteaseSelfCheck = () => isNeteaseDesktop() || Boolean(neteaseEnv().web?.apiBase.trim());
/** 跑一次自检；没有可检查的对象时返回 null。自己不抛错：失败写进结果里（桌面版问不到 main 入口时是 null）。 */
const runNeteaseSelfCheck = async () => {
	let result;
	if (isNeteaseDesktop()) try {
		result = await neteaseEnv().call("selfCheck");
	} catch (error) {
		console.warn("[NeteaseProvider] self-check:failed", error);
		return null;
	}
	else {
		const remoteBase = neteaseEnv().web?.apiBase.trim() ?? "";
		if (!remoteBase) return null;
		result = await probeRemoteApi(remoteBase);
	}
	return result;
};
//#endregion
//#region netease/core/neteaseProvider.ts
/** A NetEase id from the text the host hands: a finite number, or a refusal. */
const toNeteaseId = (id) => {
	const numericId = Number(id);
	if (!Number.isFinite(numericId) || String(id).trim() === "") throw new Error(`Invalid NetEase id: ${String(id)}`);
	return numericId;
};
const mapQuality = (quality) => {
	if (quality === "standard") return "standard";
	if (quality === "high") return "exhigh";
	return quality;
};
/**
* The `level`/`bitrate` pair the listening report carries, which is NetEase's own client vocabulary
* and therefore stays inside this adapter. Defaults match the documented ones for `/scrobble/v1`.
*/
const mapScrobbleQuality = (quality) => {
	if (quality === "standard") return {
		level: "standard",
		bitrate: 128
	};
	if (quality === "lossless") return {
		level: "lossless",
		bitrate: 999
	};
	if (quality === "hires") return {
		level: "hires",
		bitrate: 1999
	};
	return {
		level: "exhigh",
		bitrate: 320
	};
};
const toFiniteNumber = (value) => {
	if (value === null || value === void 0 || value === "") return void 0;
	const number = Number(value);
	return Number.isFinite(number) ? number : void 0;
};
/** One group of the style recommendation's styles (`{ categoryId, categoryName, tagVOList }`); tags without an id are left out. */
const normalizeDailyStyleGroup = (value) => {
	const raw = value;
	return {
		id: raw?.categoryId != null ? String(raw.categoryId) : "",
		name: typeof raw?.categoryName === "string" ? raw.categoryName : "",
		tags: (Array.isArray(raw?.tagVOList) ? raw.tagVOList : []).filter((tag) => tag?.tagId != null).map((tag) => ({
			id: String(tag.tagId),
			name: typeof tag.tagName === "string" ? tag.tagName : String(tag.tagId)
		}))
	};
};
const optionalText = (value) => typeof value === "string" && value ? value : void 0;
/** A part of an answer as fields to read (none when it is no object). */
const asAnswer = (value) => value && typeof value === "object" ? value : {};
/** The dates of the daily recommendations' history, in `data.dates` or `dates`. */
const datesIn = (response) => {
	const answer = asAnswer(response);
	const dates = asAnswer(answer.data).dates || answer.dates;
	return Array.isArray(dates) ? dates : [];
};
const normalizeUser = (value) => {
	const raw = value;
	const vipType = toFiniteNumber(raw?.vipType);
	const avatarUrl = optionalText(raw?.avatarUrl);
	const backgroundUrl = optionalText(raw?.backgroundUrl);
	return {
		id: String(raw?.userId ?? raw?.id ?? 0),
		nickname: String(raw?.nickname || ""),
		...avatarUrl ? { avatarUrl } : {},
		...backgroundUrl ? { backgroundUrl } : {},
		...vipType === void 0 ? {} : { vipType }
	};
};
const namedRef = (id, name) => {
	const numeric = Number(id);
	return Number.isFinite(numeric) && numeric > 0 ? {
		id: String(numeric),
		name
	} : {
		id: "",
		name,
		ref: false
	};
};
const normalizeArtistSummary = (value) => {
	const raw = value;
	const name = String(raw?.name || "");
	return name ? namedRef(raw?.id, name) : null;
};
const normalizeStringList = (value) => Array.isArray(value) ? value.map((item) => String(item || "")).filter(Boolean) : [];
const NETEASE_LIKED_PLAYLIST_SPECIAL_TYPE = 5;
/**
* `/user/playlist` 的条目是不是这个账号自己的「我喜欢的音乐」：`specialType: 5` 且创建者就是这个账号。
* 收藏的别人的「喜欢的音乐」也是 5，标成 isLiked 会让「从歌单移除」变成取消自己账号的喜欢，所以必须比对创建者。
*/
const isOwnNeteaseLikedPlaylist = (value, userId) => {
	const raw = value;
	if (Number(raw?.specialType) !== NETEASE_LIKED_PLAYLIST_SPECIAL_TYPE) return false;
	const creatorId = raw?.creator?.userId ?? raw?.userId;
	return creatorId !== void 0 && creatorId !== null && String(creatorId) === userId;
};
const normalizeNeteaseCollection = (value, type = "playlist") => {
	const raw = value;
	const artists = (Array.isArray(raw?.artists) ? raw.artists : raw?.artist ? [raw.artist] : []).map(normalizeArtistSummary).filter((artist) => Boolean(artist));
	const aliases = normalizeStringList(raw?.alias || raw?.aliases);
	const publishedAt = Number(raw?.publishedAt ?? raw?.publishTime);
	const playCount = Number(raw?.playCount);
	const updatedAt = Number(raw?.updatedAt ?? raw?.updateTime);
	const tracksUpdatedAt = Number(raw?.tracksUpdatedAt ?? raw?.trackUpdateTime);
	const coverUrl = optionalText(raw?.coverUrl || raw?.coverImgUrl || raw?.picUrl);
	const description = optionalText(raw?.description || raw?.briefDesc || raw?.briefDescription || raw?.copywriter);
	const trackCount = toFiniteNumber(raw?.trackCount ?? raw?.size);
	const publisher = raw?.publisher || raw?.company;
	const kind = type === "album" || type === "artist" ? type : typeof raw?.type === "string" && raw.type || (raw?.specialType === "cloud" ? "cloud" : type);
	return {
		id: String(raw?.id ?? 0),
		name: String(raw?.name || ""),
		type: kind,
		...coverUrl ? { coverUrl } : {},
		...description ? { description } : {},
		...trackCount === void 0 ? {} : { trackCount },
		...type === "artist" && Number(raw?.albumSize) > 0 ? { albumCount: Number(raw?.albumSize) } : {},
		...raw?.creator ? { creator: normalizeUser(raw.creator) } : {},
		...artists.length > 0 ? { artists } : {},
		...aliases.length > 0 ? { aliases } : {},
		...Number.isFinite(publishedAt) && publishedAt > 0 ? { publishedAt } : {},
		...typeof publisher === "string" && publisher ? { publisher } : {},
		...Number.isFinite(playCount) && playCount >= 0 ? { playCount } : {},
		...Number.isFinite(updatedAt) && updatedAt > 0 ? { updatedAt } : {},
		...Number.isFinite(tracksUpdatedAt) && tracksUpdatedAt > 0 ? { tracksUpdatedAt } : {},
		...raw?.specialType === "liked" || raw?.isLiked === true ? { isLiked: true } : {}
	};
};
const NON_LATIN_LETTER = /[^\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/u;
const LATIN_LETTER = /\p{Script=Latin}/u;
const otherArtistNamesOf = (raw) => {
	const record = raw && typeof raw === "object" ? raw : {};
	const base = record.simpleSong && typeof record.simpleSong === "object" ? record.simpleSong : record;
	const names = (Array.isArray(base.ar) ? base.ar : Array.isArray(base.artists) ? base.artists : []).map((artist) => {
		const name = String(artist?.name || "").trim();
		if (!name) return { name };
		const wantsLatin = NON_LATIN_LETTER.test(name);
		const other = [artist?.tns, artist?.alias].flatMap((list) => Array.isArray(list) ? list : []).map((value) => String(value ?? "").trim()).find((value) => value && value !== name && (wantsLatin ? LATIN_LETTER.test(value) && !NON_LATIN_LETTER.test(value) : NON_LATIN_LETTER.test(value)));
		return other ? {
			name,
			other
		} : { name };
	});
	return names.some((entry) => entry.other) ? names.map((entry) => entry.other ?? entry.name).filter(Boolean).join(", ") : "";
};
const asJson = (value) => JSON.parse(JSON.stringify(value));
/** The source's song from NetEase's answer (a raw song, a cloud entry, or one this transport already read). */
const normalizeNeteaseSong = (raw) => {
	const song = neteaseApi.normalizeSongResult(raw);
	const isCloud = song.t === 1 || song.t === 2 || song.sourceType === "cloud";
	const otherArtistNames = otherArtistNamesOf(raw);
	const data = {};
	if (typeof song.fee === "number") data.fee = song.fee;
	if (song.privilege) data.privilege = asJson(song.privilege);
	if (song.noCopyrightRcmd) data.noCopyrightRcmd = asJson(song.noCopyrightRcmd);
	if (typeof song.resourceState === "boolean") data.resourceState = song.resourceState;
	if (song.t === 1 || song.t === 2) data.t = song.t;
	if (otherArtistNames) data.otherArtistNames = otherArtistNames;
	const albumName = song.album.name || "";
	return {
		id: String(song.id),
		title: song.name,
		artists: song.artists.map((artist) => namedRef(artist.id, artist.name)),
		album: {
			...namedRef(song.album.id, albumName),
			...song.album.coverUrl ? { coverUrl: song.album.coverUrl } : {}
		},
		durationMs: Number.isFinite(song.durationMs) && song.durationMs > 0 ? song.durationMs : 0,
		...song.aliases.length ? { aliases: song.aliases.map(String) } : {},
		...song.translatedNames.length ? { translatedTitles: song.translatedNames.map(String) } : {},
		...isCloud ? { variant: "cloud" } : {},
		...Object.keys(data).length > 0 ? { data } : {}
	};
};
/** What NetEase said of the song's rights, as it was kept on the song's data. */
const neteaseFieldsOf = (song) => {
	const data = song.data ?? {};
	const privilege = data.privilege && typeof data.privilege === "object" && !Array.isArray(data.privilege) ? data.privilege : void 0;
	const noCopyrightRcmd = data.noCopyrightRcmd && typeof data.noCopyrightRcmd === "object" && !Array.isArray(data.noCopyrightRcmd) ? data.noCopyrightRcmd : null;
	return {
		...privilege ? { privilege } : {},
		noCopyrightRcmd
	};
};
const LISTENING_RANK_RANGES = ["week", "all"];
const NETEASE_LISTENING_RANK = {
	week: {
		type: 1,
		rows: "weekData"
	},
	all: {
		type: 0,
		rows: "allData"
	}
};
/** A play count NetEase gave, on the row read from its ranking; anything else leaves the song as it is. */
const withListenCount = (song, count) => {
	const value = Number(count);
	return count !== null && count !== void 0 && count !== "" && Number.isFinite(value) && value >= 0 ? {
		...song,
		row: {
			...song.row,
			listenCount: Math.floor(value)
		}
	} : song;
};
/**
* A user's listening ranking over a span, in NetEase's order. Only the signed-in account's own is
* read: NetEase answers -2 (无权限访问) where the asker may not see it, which for one's own ranking
* is a request that came without the sign-in (an anonymous one is answered so). It fails like any
* other refusal, rather than reading as a ranking with no songs.
*/
const readNeteaseListeningRank = async (userId, range) => {
	const { type, rows } = NETEASE_LISTENING_RANK[range];
	const response = await neteaseApi.getUserRecord(toNeteaseId(userId), type);
	if (isRefusedNeteaseAnswer(response)) throw neteaseAnswerError(response, "the listening ranking");
	const list = response?.[rows];
	if (!Array.isArray(list)) throw neteaseError("invalid-response", `NetEase returned no listening ranking (${rows})`);
	return list.filter((row) => row?.song && typeof row.song === "object").map((row) => withListenCount(normalizeNeteaseSong(row.song), row.playCount));
};
/**
* The entry for one span of a user's ranking. Its id names the user: the songs of one account's
* ranking are never shown, or kept, as another's. Named in the app's language, as it is shown among the playlists.
*/
const listeningRankCollection = (user, range, songs) => {
	const coverUrl = songs.find((song) => song.album?.coverUrl)?.album?.coverUrl || user.avatarUrl;
	return {
		id: `listening-rank-${range}-${user.id}`,
		type: "listening_rank",
		listeningRank: range,
		name: neteaseEnv().translate(`listeningRank.${range}`),
		description: neteaseEnv().translate("listeningRank.description"),
		...coverUrl ? { coverUrl } : {},
		trackCount: songs.length,
		isOwned: false,
		creator: user
	};
};
const dropNeteaseSignIn = () => {
	neteaseEnv().pageStore("netease").set("cookie", null);
};
let cookieAskedWith = null;
const describeQrResponse = (response) => `code ${response?.code ?? "none"}: ${response?.message || response?.msg || "no message"}`;
const yesNo = (value) => value ? "yes" : "no";
let lastLoginStatusCheck = null;
const noteLoginStatusCheck = (summary) => {
	lastLoginStatusCheck = `${(/* @__PURE__ */ new Date()).toISOString().slice(11, 23)} ${summary}`;
};
const throwIfLoginCheckRefused = (response, route) => {
	const code = Number(response?.code ?? response?.data?.code);
	if ([
		301,
		401,
		403
	].includes(code) || code === 200 && httpErrorStatusOf(response) === void 0) return;
	noteLoginStatusCheck(`${route} code=${code} refused`);
	throw neteaseAnswerError(response, route);
};
const extractCloudLyricText = (response) => response?.lrc || response?.data?.lrc || response?.lyric || response?.data?.lyric || "";
/** `/song/chorus`'s spans, in seconds; none for an answer that is no success. */
const parseNeteaseChorusRanges = (value) => {
	const chorusRes = value;
	if (!chorusRes || chorusRes.code !== 200) return [];
	const ranges = chorusRes.chorus || chorusRes.data || [];
	if (!Array.isArray(ranges) || ranges.length === 0) return [];
	return ranges.map((range) => ({
		startTime: (range.startTime ?? 0) / 1e3,
		endTime: (range.endTime ?? 0) / 1e3
	})).filter((range) => Number.isFinite(range.startTime) && Number.isFinite(range.endTime) && range.endTime > range.startTime);
};
const neteaseChorusRangesCache = /* @__PURE__ */ new Map();
const getNeteaseChorusRanges = async (songId) => {
	const parsedId = toNeteaseId(songId);
	const cacheKey = String(parsedId);
	const cached = neteaseChorusRangesCache.get(cacheKey);
	if (cached) return cached;
	const request = Promise.resolve(neteaseApi.getChorus(parsedId)).then(parseNeteaseChorusRanges).catch((error) => {
		console.warn(`[NeteaseProvider] Failed to fetch chorus ranges for song ${songId}:`, errorFields(error));
		return [];
	});
	neteaseChorusRangesCache.set(cacheKey, request);
	return request;
};
const ENHANCED_LRC_ANGLE = /<\d{2}:\d{2}[.:]\d{2,3}>/;
const ENHANCED_LRC_INLINE_BRACKET = /(?:^|\n)\s*\[\d{2}:\d{2}[.:]\d{2,3}\][^[\]\n]+(?:\[\d{2}:\d{2}[.:]\d{2,3}\][^[\]\n]*)+/m;
const neteaseLrcFormatOf = (text) => ENHANCED_LRC_ANGLE.test(text) || ENHANCED_LRC_INLINE_BRACKET.test(text) ? "enhanced-lrc" : "lrc";
const branchText = (branch) => {
	const lyric = branch && typeof branch === "object" ? branch.lyric : void 0;
	return typeof lyric === "string" ? lyric : "";
};
/**
* `/lyric/new`'s answer as the source's tracks: the line-timed `lrc` with `tlyric` and `romalrc`, the word-timed `yrc`
* with its own `ytlrc` and `yromalrc` (without them it borrows the line-timed ones, as the host's reading did).
*/
const neteaseLyricsOf = (payload) => {
	const source = payload ?? {};
	const mainText = branchText(source.lrc);
	const lrc = asAnswer(source.lrc);
	const yrcText = branchText(source.yrc) || branchText(lrc.yrc);
	const ytlrc = branchText(source.ytlrc) || branchText(lrc.ytlrc);
	const yromalrc = branchText(source.yromalrc) || branchText(lrc.yromalrc);
	const tlyric = branchText(source.tlyric);
	const romalrc = branchText(source.romalrc) || branchText(lrc.romalrc);
	if (Boolean(source.pureMusic || lrc.pureMusic || asAnswer(source.yrc).pureMusic || asAnswer(source.ytlrc).pureMusic || asAnswer(source.tlyric).pureMusic) || (mainText ? neteaseEnv().isPureMusicText(mainText) : false)) return { isPureMusic: true };
	const main = mainText ? {
		format: neteaseLrcFormatOf(mainText),
		text: mainText,
		...tlyric ? { translationText: tlyric } : {},
		...romalrc ? { romanizationText: romalrc } : {}
	} : void 0;
	const wordByWord = yrcText ? {
		format: "yrc",
		text: yrcText,
		...ytlrc ? { translationText: ytlrc } : {},
		...yromalrc ? { romanizationText: yromalrc } : {}
	} : void 0;
	return {
		...main ? { main } : {},
		...wordByWord ? { wordByWord } : {}
	};
};
const getLyrics = async (song, context) => {
	if (song.variant === "cloud" && context?.userId != null) {
		const response = await neteaseApi.getCloudLyric(toNeteaseId(context.userId), toNeteaseId(song.id));
		return {
			...neteaseLyricsOf({ lrc: { lyric: extractCloudLyricText(response) } }),
			chorusRanges: await getNeteaseChorusRanges(song.id)
		};
	}
	const response = await neteaseApi.getLyric(toNeteaseId(song.id));
	return {
		...neteaseLyricsOf(neteaseApi.getProcessedLyricPayload(response)),
		chorusRanges: await getNeteaseChorusRanges(song.id)
	};
};
const getNeteaseAlternateArtistName = (song) => {
	const other = song.data?.otherArtistNames;
	if (typeof other !== "string" || !other) return Promise.resolve(null);
	return Promise.resolve(other === song.artists.map((artist) => artist.name).join(", ") ? null : other);
};
const songIdOf = (id) => {
	const text = id.trim();
	if (!/^\d+$/.test(text)) return null;
	const value = Number(text);
	return Number.isSafeInteger(value) && value > 0 ? String(value) : null;
};
/** NetEase's list of songs as the source's songs; none where it gave no list. */
const songsIn = (list) => Array.isArray(list) ? list.map(normalizeNeteaseSong) : [];
/** NetEase's list of playlists, albums or artists as the source's collections; none where it gave no list. */
const collectionsIn = (list, type) => Array.isArray(list) ? list.map((raw) => normalizeNeteaseCollection(raw, type)) : [];
const pageOf = (items, offset, hasMore, total) => ({
	items,
	hasMore,
	nextOffset: offset + items.length,
	...total === void 0 ? {} : { total }
});
const idOf = (value) => typeof value === "object" ? value.id : value;
/** The source (`netease`). */
const createNeteaseSource = () => {
	const getLikedSongIds = async (userId) => {
		const response = await neteaseApi.getLikedSongs(toNeteaseId(userId));
		const code = Number(response?.code);
		if ([
			301,
			401,
			403
		].includes(code)) throw neteaseError("auth-required", "NetEase rejected the liked-songs request: not signed in", { code });
		if (code !== 200 || !Array.isArray(response.ids)) throw neteaseError("unavailable", `NetEase returned no liked-songs list (code ${response.code})`, { code });
		return {
			ids: response.ids.map((id) => String(id)),
			whole: true
		};
	};
	return {
		id: "netease",
		displayName: neteaseTextKey("name.lyrics"),
		shortName: neteaseTextKey("name.short"),
		mark: {
			letter: "云",
			color: "#dc2626"
		},
		describeFailure: describeNeteaseFailure,
		capabilities: {
			"search@1": {
				async searchSongs(query, limit, offset) {
					const response = await neteaseApi.cloudSearch(query, limit, offset);
					const items = songsIn(asAnswer(response.result).songs);
					const total = Number(asAnswer(response.result).songCount || items.length);
					return pageOf(items, offset, offset + items.length < total, total);
				},
				async searchAlbums(query, limit, offset) {
					const response = await neteaseApi.cloudSearch(query, limit, offset, 10);
					const items = collectionsIn(asAnswer(response.result).albums, "album");
					const total = Number(asAnswer(response.result).albumCount || items.length);
					return pageOf(items, offset, items.length > 0 && offset + items.length < total, total);
				},
				async searchPlaylists(query, limit, offset) {
					const response = await neteaseApi.cloudSearch(query, limit, offset, 1e3);
					const items = collectionsIn(asAnswer(response.result).playlists, "playlist");
					const total = Number(asAnswer(response.result).playlistCount || items.length);
					return pageOf(items, offset, items.length > 0 && offset + items.length < total, total);
				}
			},
			"songs@1": {
				metadataMatch: true,
				async getSong(id) {
					const raw = (await neteaseApi.getSongDetail(toNeteaseId(id)))?.songs?.[0];
					return raw ? normalizeNeteaseSong(raw) : null;
				},
				async getSongs(ids) {
					const numericIds = ids.map((id) => {
						const numericId = Number(id);
						return Number.isFinite(numericId) && id.trim() !== "" ? numericId : null;
					});
					const asked = [...new Set(numericIds.filter((id) => id !== null))];
					const found = /* @__PURE__ */ new Map();
					for (let start = 0; start < asked.length; start += 50) {
						const response = await neteaseApi.getSongDetail(asked.slice(start, start + 50));
						if (isRefusedNeteaseAnswer(response)) throw neteaseAnswerError(response, "the song details");
						for (const raw of response?.songs ?? []) {
							const songId = Number(raw?.id);
							if (Number.isFinite(songId)) found.set(songId, normalizeNeteaseSong(raw));
						}
					}
					return numericIds.map((id) => id === null ? null : found.get(id) ?? null);
				},
				songsPerRequest: 50,
				getAvailability(song) {
					return resolveNeteaseSongAvailability(neteaseFieldsOf(song));
				},
				async getReplacement(song) {
					const replacement = await neteaseApi.getUnavailableSongReplacement({
						id: toNeteaseId(song.id),
						...neteaseFieldsOf(song)
					});
					if (!replacement?.replacementSong) return null;
					return {
						song: normalizeNeteaseSong(replacement.replacementSong),
						...replacement.typeDesc ? { label: replacement.typeDesc } : {}
					};
				},
				getPageUrl(song) {
					return song.id ? `https://music.163.com/#/song?id=${encodeURIComponent(song.id)}` : null;
				}
			},
			"playback.audio@1": { async getAudioSource(song, quality) {
				const response = await neteaseApi.getSongUrl(toNeteaseId(song.id), mapQuality(quality));
				if (isRefusedNeteaseAnswer(response)) throw neteaseAnswerError(response, "the song URL");
				const raw = response?.data?.[0];
				const rawUrl = raw?.url;
				if (!rawUrl) throw neteaseNoUrlError(raw?.code, raw?.fee);
				const preview = typeof raw?.freeTrialInfo === "object" && raw.freeTrialInfo !== null;
				const trackGain = toFiniteNumber(raw?.gain);
				return {
					url: String(rawUrl).replace(/^http:/, "https:"),
					quality,
					...preview ? { preview } : {},
					...trackGain === void 0 ? {} : { replayGain: { trackGain } }
				};
			} },
			"reports@1": {
				canReport(song) {
					if (song.variant === "cloud") return false;
					return /^\d+$/.test(song.id) && Number(song.id) > 0;
				},
				async report(song, report) {
					const { level, bitrate } = mapScrobbleQuality(report.quality);
					const response = await neteaseApi.scrobbleV1({
						id: toNeteaseId(song.id),
						time: Math.round(report.playedSeconds),
						name: song.title || void 0,
						artist: song.artists.map((artist) => artist.name).filter(Boolean).join(", ") || void 0,
						level,
						bitrate,
						...report.totalSeconds ? { total: Math.round(report.totalSeconds) } : {}
					});
					const code = Number(response?.code);
					if (!Number.isFinite(code)) throw neteaseError("unavailable", "NetEase returned no status code for the listening report");
					if ([
						301,
						401,
						403
					].includes(code)) throw neteaseError("auth-required", "NetEase rejected the listening report: not signed in", { code });
					if (code !== 200) throw neteaseError("unavailable", `NetEase rejected the listening report: code ${code}`, { code });
				}
			},
			"lyrics@1": {
				crossSource: { name: neteaseTextKey("name.lyrics") },
				getLyrics,
				getChorusRanges: getNeteaseChorusRanges,
				getAlternateArtistName: getNeteaseAlternateArtistName,
				songIdOf
			},
			"auth@1": {
				getLoginTexts: () => ({
					title: neteaseTextKey("login.title"),
					note: neteaseTextKey("login.note")
				}),
				...isNeteaseDesktop() ? { localService: neteaseLocalService } : {},
				async getLoginStatus() {
					cookieAskedWith = readNeteaseCookie() || null;
					const loginResponse = await neteaseApi.getLoginStatus();
					throwIfLoginCheckRefused(loginResponse, "login/status");
					const loginProfile = loginResponse?.data?.profile;
					const loginCode = Number(loginResponse?.code ?? loginResponse?.data?.code);
					if (!loginProfile || [
						301,
						401,
						403
					].includes(loginCode)) {
						noteLoginStatusCheck(`login/status code=${loginCode} profile=${yesNo(Boolean(loginProfile))}`);
						return null;
					}
					const accountResponse = await neteaseApi.getUserAccount();
					throwIfLoginCheckRefused(accountResponse, "user/account");
					const accountCode = Number(accountResponse?.code ?? accountResponse?.data?.code);
					const accountProfile = accountResponse?.profile;
					const accountId = accountResponse?.account?.id ?? accountProfile?.userId;
					const loginId = loginProfile?.userId ?? loginProfile?.id;
					const sameUser = Boolean(accountId && loginId && String(accountId) === String(loginId));
					if (!accountProfile || [
						301,
						401,
						403
					].includes(accountCode) || !sameUser) {
						noteLoginStatusCheck(`user/account code=${accountCode} profile=${yesNo(Boolean(accountProfile))} same-user=${yesNo(sameUser)}`);
						return null;
					}
					noteLoginStatusCheck(`signed in (login/status code=${loginCode}, user/account code=${accountCode})`);
					return normalizeUser({
						...loginProfile,
						...accountProfile
					});
				},
				async logout() {
					const told = neteaseApi.logout();
					dropNeteaseSignIn();
					await told;
				},
				signInRanOut() {
					if ((readNeteaseCookie() || null) === cookieAskedWith) {
						dropNeteaseSignIn();
						return;
					}
					console.log("[NeteaseProvider] The sign-in that ran out was replaced meanwhile: the new cookie stays");
				},
				showsKeptAccountAtStart: true,
				async startLogin() {
					const response = await neteaseApi.getQrKey();
					const key = response?.data?.unikey;
					if (!key) throw neteaseError("invalid-response", `NetEase gave no QR key: ${describeQrResponse(response)}`, response);
					return String(key);
				},
				async createQr(key) {
					const response = await neteaseApi.createQr(key);
					const image = String(response?.data?.qrimg || "");
					if (image) return image;
					throw neteaseError("invalid-response", `NetEase QR image request failed: ${describeQrResponse(response)}`, response);
				},
				async checkLogin(key) {
					let response;
					try {
						response = await neteaseApi.checkQr(key);
					} catch (error) {
						if (error instanceof NeteaseLoginHttpError && error.httpStatus === 502) {
							const failure = describeNeteaseLoginFailure("check", error);
							return {
								state: "error",
								message: `HTTP 502: ${describeQrResponse(error.answer)}`,
								...failure ? { failure } : {},
								transient: true
							};
						}
						throw error;
					}
					switch (response?.code) {
						case 800: return { state: "expired" };
						case 801: return { state: "waiting" };
						case 802: return { state: "scanned" };
						case 803:
							if (typeof response?.cookie === "string" && response.cookie) neteaseEnv().pageStore("netease").set("cookie", String(asAnswer(response).cookie));
							return { state: "confirmed" };
						default: return {
							state: "error",
							message: describeQrResponse(response),
							failure: neteaseCheckFailure(response)
						};
					}
				},
				describeLoginFailure: describeNeteaseLoginFailure,
				getLoginDiagnostics: () => collectNeteaseLoginDiagnostics(lastLoginStatusCheck),
				canRunLoginSelfCheck: canRunNeteaseSelfCheck,
				runLoginSelfCheck: runNeteaseSelfCheck
			},
			"library@1": {
				async getUserPlaylists(userId, limit, offset) {
					const response = await neteaseApi.getUserPlaylists(toNeteaseId(userId), limit, offset);
					const items = collectionsIn(Array.isArray(response.playlist) ? response.playlist.map((item) => isOwnNeteaseLikedPlaylist(item, userId) ? {
						...item,
						isLiked: true
					} : item) : []);
					return pageOf(items, offset, items.length === limit);
				},
				getLikedSongIds,
				async getLikedSongCount(userId) {
					return (await getLikedSongIds(userId)).ids.length;
				},
				async getUserAlbums(_userId, limit, offset) {
					const response = await neteaseApi.getFavoriteAlbums(limit, offset);
					const items = collectionsIn(response.data, "album");
					return pageOf(items, offset, Boolean(response.hasMore));
				},
				async getCloudCollection(user) {
					const response = await neteaseApi.getUserCloud(1, 0);
					const trackCount = Number(response?.count || 0);
					if (trackCount <= 0) return null;
					const firstSong = response?.songs?.[0] ? normalizeNeteaseSong(response.songs[0]) : null;
					return normalizeNeteaseCollection({
						id: -100,
						name: neteaseEnv().translate("cloud.name"),
						description: neteaseEnv().translate("cloud.description"),
						specialType: "cloud",
						coverImgUrl: firstSong?.album?.coverUrl || user?.avatarUrl,
						trackCount,
						...user ? { creator: {
							userId: user.id,
							nickname: user.nickname,
							avatarUrl: user.avatarUrl,
							vipType: user.vipType
						} } : {}
					}, "cloud");
				},
				async getListeningRankCollections(user) {
					const entries = (await Promise.all(LISTENING_RANK_RANGES.map(async (range) => ({
						range,
						songs: await readNeteaseListeningRank(user.id, range)
					})))).filter(({ songs }) => songs.length > 0).map(({ range, songs }) => listeningRankCollection(user, range, songs));
					console.info("[NeteaseProvider] Listening ranking read", { entries: entries.map((entry) => `${entry.listeningRank}:${entry.trackCount}`) });
					return entries;
				}
			},
			"catalog@1": {
				async getPlaylistTracks(id, limit, offset) {
					const response = await neteaseApi.getPlaylistTracks(toNeteaseId(id), limit, offset);
					if (isRefusedNeteaseAnswer(response)) throw neteaseAnswerError(response, "the playlist tracks");
					const items = songsIn(response.songs);
					return pageOf(items, offset, items.length === limit);
				},
				async getCloudTracks(limit, offset) {
					const response = await neteaseApi.getUserCloud(limit, offset);
					const items = songsIn(response.songs).map((song) => ({
						...song,
						variant: "cloud"
					}));
					const total = toFiniteNumber(response.count);
					return pageOf(items, offset, Boolean(response.hasMore), total);
				},
				async getListeningRankTracks(range, limit, offset, collection) {
					const userId = collection?.creator?.id;
					if (!userId) throw neteaseError("invalid-response", "The listening ranking entry names no user");
					const songs = await readNeteaseListeningRank(userId, range);
					const items = songs.slice(offset, offset + limit);
					return pageOf(items, offset, offset + items.length < songs.length, songs.length);
				},
				async getAlbumDetail(id, existingCollection) {
					const response = await neteaseApi.getAlbum(toNeteaseId(id));
					if (isRefusedNeteaseAnswer(response)) throw neteaseAnswerError(response, "the album detail");
					const rawAlbum = response?.album;
					if (!rawAlbum) return existingCollection || null;
					const normalized = normalizeNeteaseCollection({
						...asAnswer(rawAlbum),
						id: asAnswer(rawAlbum).id ?? id
					}, "album");
					const keep = (key, value) => value === void 0 || value === "" ? {} : { [key]: value };
					return {
						...normalized,
						name: normalized.name || existingCollection?.name || "",
						...keep("coverUrl", normalized.coverUrl || existingCollection?.coverUrl),
						...keep("description", normalized.description || existingCollection?.description),
						...keep("trackCount", normalized.trackCount ?? existingCollection?.trackCount),
						...keep("artists", normalized.artists?.length ? normalized.artists : existingCollection?.artists),
						...keep("aliases", normalized.aliases?.length ? normalized.aliases : existingCollection?.aliases),
						...keep("publishedAt", normalized.publishedAt ?? existingCollection?.publishedAt),
						...keep("publisher", normalized.publisher || existingCollection?.publisher)
					};
				},
				async getAlbumTracks(id) {
					const response = await neteaseApi.getAlbum(toNeteaseId(id));
					if (isRefusedNeteaseAnswer(response)) throw neteaseAnswerError(response, "the album tracks");
					const items = songsIn(response.songs);
					return pageOf(items, 0, false);
				},
				async getArtistSongs(id, limit, offset) {
					const response = await neteaseApi.getArtistSongs(toNeteaseId(id), limit, offset);
					const items = songsIn(response.songs);
					const total = Number(response?.total);
					return pageOf(items, offset, Boolean(response.more), Number.isFinite(total) && total > 0 ? total : void 0);
				},
				async getArtistAlbums(id, limit, offset) {
					const response = await neteaseApi.getArtistAlbums(toNeteaseId(id), limit, offset);
					const items = collectionsIn(response.hotAlbums, "album");
					return pageOf(items, offset, Boolean(response.more));
				},
				async getArtistDetail(id) {
					const response = await neteaseApi.getArtistDetail(toNeteaseId(id));
					if (isRefusedNeteaseAnswer(response)) throw neteaseAnswerError(response, "the artist detail");
					const artist = response?.data?.artist;
					if (!artist) return null;
					const artistFields = asAnswer(artist);
					const coverUrl = optionalText(artistFields.cover || artistFields.picUrl);
					const transNames = normalizeStringList(artistFields.transNames);
					const { aliases: _aliases, ...normalized } = normalizeNeteaseCollection(artist, "artist");
					return {
						...normalized,
						...coverUrl ? { coverUrl } : {},
						trackCount: Number(artist.musicSize || 0),
						albumCount: Number(artist.albumSize || 0),
						data: {
							musicSize: Number(artist.musicSize || 0),
							albumSize: Number(artist.albumSize || 0),
							transNames
						},
						...transNames.length > 0 ? { aliases: transNames } : {}
					};
				},
				async getSubscriptionStatus(type, id) {
					const response = type === "playlist" ? await neteaseApi.getPlaylistDetailDynamic(toNeteaseId(id)) : await neteaseApi.getAlbumDetailDynamic(toNeteaseId(id));
					return type === "playlist" ? Boolean(response?.subscribed) : Boolean(response?.isSub);
				}
			},
			"recommendations@1": {
				personalFmModes: true,
				getPersonalFmCatalog(station) {
					if (station) return Promise.reject(neteaseError("unsupported", "NetEase has no such station"));
					return Promise.resolve(neteaseFmCatalog());
				},
				async getDailySongs(refresh) {
					const response = await neteaseApi.getDailyRecommendedSongs(refresh);
					return songsIn(response.songs);
				},
				async getPersonalFm(options) {
					const response = await neteaseApi.getPersonalFm(options ? {
						mode: options.mode,
						submode: options.submode ?? null
					} : void 0);
					return songsIn(response.data);
				},
				async getRecommendedCollections(limit) {
					const response = await neteaseApi.getPersonalizedPlaylists(limit);
					return collectionsIn(response.result);
				},
				async getHistoryEntries() {
					const response = await neteaseApi.getDailyRecommendationHistoryDates();
					return datesIn(response).map((date) => ({
						id: String(date),
						label: String(date)
					}));
				},
				async getHistoryDates() {
					const response = await neteaseApi.getDailyRecommendationHistoryDates();
					return datesIn(response).map(String);
				},
				async getHistorySongs(entry) {
					const response = await neteaseApi.getDailyRecommendationHistoryDetail(typeof entry === "string" ? entry : entry.id);
					return songsIn(asAnswer(response.data).songs || response.songs);
				},
				async dislikeSong(id) {
					const response = await neteaseApi.dislikeDailyRecommendedSong(toNeteaseId(id));
					return {
						...response.song ? { replacement: normalizeNeteaseSong(response.song) } : {},
						limitReached: Number(response?.code) === 432
					};
				},
				async getDailyStyleGroups() {
					const response = await neteaseApi.getDailyStyleConfigs();
					if (isRefusedNeteaseAnswer(response)) throw neteaseAnswerError(response, "the daily style groups");
					const categorys = asAnswer(asAnswer(response).data).categorys;
					return (Array.isArray(categorys) ? categorys : []).map(normalizeDailyStyleGroup).filter((group) => group.id && group.tags.length > 0);
				},
				async getDailyStyleSongs() {
					const response = await neteaseApi.getDailyStyleSongs();
					if (isRefusedNeteaseAnswer(response)) throw neteaseAnswerError(response, "the daily style songs");
					const picked = normalizeDailyStyleGroup(response?.data?.tags);
					return {
						songs: songsIn(response.songs),
						selection: picked.id && picked.tags.length > 0 ? {
							groupId: picked.id,
							tagIds: picked.tags.map((tag) => tag.id)
						} : null
					};
				},
				async setDailyStyle(selection) {
					const response = await neteaseApi.setDailyStyle(Number(selection.groupId), selection.tagIds.map(Number));
					if (isRefusedNeteaseAnswer(response) || response?.data?.saveSuccess === false) throw neteaseAnswerError(response, "the daily style");
				}
			},
			"explore@1": createNeteaseExplore({
				song: normalizeNeteaseSong,
				collection: normalizeNeteaseCollection
			}),
			"mutations@1": {
				async likeSong(song, liked) {
					await neteaseApi.likeSong(toNeteaseId(idOf(song)), liked);
				},
				async updatePlaylistTracks(operation, playlist, tracks) {
					const response = await neteaseApi.updatePlaylistTracks(operation, toNeteaseId(idOf(playlist)), tracks.map((track) => toNeteaseId(idOf(track))));
					const code = Number(response?.body?.code ?? response?.code);
					if ([
						301,
						401,
						403
					].includes(code)) throw neteaseError("auth-required", "NetEase refused the playlist change: not signed in", { code });
					if (code !== 200) throw neteaseError("unavailable", `NetEase refused the playlist change: code ${code}`, { code });
				},
				async subscribePlaylist(playlist, subscribed) {
					await neteaseApi.subscribePlaylist(toNeteaseId(idOf(playlist)), subscribed);
				},
				async subscribeAlbum(id, subscribed) {
					await neteaseApi.subscribeAlbum(toNeteaseId(id), subscribed);
				}
			},
			"covers@1": neteaseCovers,
			"raw@1": neteaseRaw
		}
	};
};
/** What the module keeps between requests: dropped when the source is made again or stops. */
const resetNeteaseProviderRuntimeCache = () => {
	neteaseChorusRangesCache.clear();
	cookieAskedWith = null;
	lastLoginStatusCheck = null;
};
//#endregion
//#region netease/core/index.ts
/** The source (`netease`). */
const createSource$1 = (env) => {
	setNeteaseEnv(env);
	disposeSource();
	return createNeteaseSource();
};
/** What the source leaves when it stops: the backend's port and state it was told, and the cached answers. */
const disposeSource = () => {
	resetNeteaseTransport();
	resetNeteaseLocalService();
	resetNeteaseProviderRuntimeCache();
};
//#endregion
//#region netease/web/index.ts
/** 接口版本：Folia 只加载它认识的版本。 */
const foliaWebSource = 1;
/** 模组清单（mod.json），网页版按它取名字、短 id 与能力。 */
const manifest = _folia_web_package_default.manifest;
/** 语言表，含构建生成的 zh-TW。 */
const locales = _folia_web_package_default.locales;
/** 音源定义：core 的 createSource，env 由 Folia 网页版给（带 `web`）。 */
const createSource = (env) => createSource$1(env);
//#endregion
export { createSource, foliaWebSource, locales, manifest };
