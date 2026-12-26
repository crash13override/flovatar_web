import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t } from "./getAddress-CHQ-dWP5.js";
import { n, t as r } from "./jsx-runtime-DGf0nAQJ.js";
// node_modules/@privy-io/are-addresses-equal/dist/esm/index.mjs
var i = /* @__PURE__ */ e(n(), 1), a = (e, n) => e === n ? !0 : e.startsWith("0x") && n.startsWith("0x") && e.length === 42 && n.length === 42 ? t(e) === t(n) : !1;
// node_modules/@privy-io/chains/dist/esm/index.mjs
function o(e, t) {
	return {
		...e,
		rpcUrls: {
			...e.rpcUrls,
			privy: { http: [t] }
		}
	};
}
var s = {
	id: 42161,
	name: "Arbitrum One",
	network: "arbitrum",
	nativeCurrency: {
		name: "Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://arbitrum-mainnet.rpc.privy.systems"] },
		alchemy: {
			http: ["https://arb-mainnet.g.alchemy.com/v2"],
			webSocket: ["wss://arb-mainnet.g.alchemy.com/v2"]
		},
		infura: {
			http: ["https://arbitrum-mainnet.infura.io/v3"],
			webSocket: ["wss://arbitrum-mainnet.infura.io/ws/v3"]
		},
		default: { http: ["https://arb1.arbitrum.io/rpc"] },
		public: { http: ["https://arb1.arbitrum.io/rpc"] }
	},
	blockExplorers: {
		etherscan: {
			name: "Arbiscan",
			url: "https://arbiscan.io"
		},
		default: {
			name: "Arbiscan",
			url: "https://arbiscan.io"
		}
	}
}, c = {
	id: 421614,
	name: "Arbitrum Sepolia",
	network: "arbitrum-sepolia",
	nativeCurrency: {
		name: "Arbitrum Sepolia Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://arbitrum-sepolia.rpc.privy.systems"] },
		default: { http: ["https://sepolia-rollup.arbitrum.io/rpc"] },
		public: { http: ["https://sepolia-rollup.arbitrum.io/rpc"] }
	},
	blockExplorers: { default: {
		name: "Blockscout",
		url: "https://sepolia-explorer.arbitrum.io"
	} },
	testnet: !0
}, l = {
	id: 43114,
	name: "Avalanche",
	network: "avalanche",
	nativeCurrency: {
		decimals: 18,
		name: "Avalanche",
		symbol: "AVAX"
	},
	rpcUrls: {
		default: { http: ["https://api.avax.network/ext/bc/C/rpc"] },
		public: { http: ["https://api.avax.network/ext/bc/C/rpc"] }
	},
	blockExplorers: {
		etherscan: {
			name: "SnowTrace",
			url: "https://snowtrace.io"
		},
		default: {
			name: "SnowTrace",
			url: "https://snowtrace.io"
		}
	}
}, u = {
	id: 43113,
	name: "Avalanche Fuji",
	network: "avalanche-fuji",
	nativeCurrency: {
		decimals: 18,
		name: "Avalanche Fuji",
		symbol: "AVAX"
	},
	rpcUrls: {
		default: { http: ["https://api.avax-test.network/ext/bc/C/rpc"] },
		public: { http: ["https://api.avax-test.network/ext/bc/C/rpc"] }
	},
	blockExplorers: {
		etherscan: {
			name: "SnowTrace",
			url: "https://testnet.snowtrace.io"
		},
		default: {
			name: "SnowTrace",
			url: "https://testnet.snowtrace.io"
		}
	},
	testnet: !0
}, d = {
	id: 8453,
	network: "base",
	name: "Base",
	nativeCurrency: {
		name: "Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://base-mainnet.rpc.privy.systems"] },
		default: { http: ["https://mainnet.base.org"] },
		public: { http: ["https://mainnet.base.org"] }
	},
	blockExplorers: {
		etherscan: {
			name: "Basescan",
			url: "https://basescan.org"
		},
		default: {
			name: "Basescan",
			url: "https://basescan.org"
		}
	}
}, f = {
	id: 84532,
	network: "base-sepolia",
	name: "Base Sepolia",
	nativeCurrency: {
		name: "Sepolia Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://base-sepolia.rpc.privy.systems"] },
		default: { http: ["https://sepolia.base.org"] },
		public: { http: ["https://sepolia.base.org"] }
	},
	blockExplorers: { default: {
		name: "Blockscout",
		url: "https://base-sepolia.blockscout.com"
	} },
	testnet: !0
}, p = {
	id: 80085,
	network: "berachain-artio",
	name: "Berachain Artio",
	nativeCurrency: {
		name: "BERA",
		symbol: "BERA",
		decimals: 18
	},
	rpcUrls: {
		default: { http: ["https://berachain-artio.rpc.privy.systems"] },
		public: { http: ["https://berachain-artio.rpc.privy.systems"] }
	},
	blockExplorers: { default: {
		name: "Beratrail",
		url: "https://artio.beratrail.io"
	} },
	testnet: !0
}, m = {
	id: 56,
	network: "bsc",
	name: "Binance Smart Chain",
	nativeCurrency: {
		name: "BNB",
		symbol: "BNB",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://bsc-mainnet.rpc.privy.systems"] },
		default: { http: ["https://56.rpc.thirdweb.com"] },
		public: { http: ["https://56.rpc.thirdweb.com"] }
	},
	blockExplorers: {
		etherscan: {
			name: "BscScan",
			url: "https://bscscan.com"
		},
		default: {
			name: "BscScan",
			url: "https://bscscan.com"
		}
	}
}, h = {
	id: 42220,
	name: "Celo Mainnet",
	network: "celo",
	nativeCurrency: {
		decimals: 18,
		name: "CELO",
		symbol: "CELO"
	},
	rpcUrls: {
		default: { http: ["https://forno.celo.org"] },
		infura: { http: ["https://celo-mainnet.infura.io/v3"] },
		public: { http: ["https://forno.celo.org"] }
	},
	blockExplorers: {
		default: {
			name: "Celo Explorer",
			url: "https://explorer.celo.org/mainnet"
		},
		etherscan: {
			name: "CeloScan",
			url: "https://celoscan.io"
		}
	},
	testnet: !1
}, g = {
	id: 44787,
	name: "Celo Alfajores Testnet",
	network: "celo-alfajores",
	nativeCurrency: {
		decimals: 18,
		name: "CELO",
		symbol: "CELO"
	},
	rpcUrls: {
		default: { http: ["https://alfajores-forno.celo-testnet.org"] },
		infura: { http: ["https://celo-alfajores.infura.io/v3"] },
		public: { http: ["https://alfajores-forno.celo-testnet.org"] }
	},
	blockExplorers: {
		default: {
			name: "Celo Explorer",
			url: "https://explorer.celo.org/alfajores"
		},
		etherscan: {
			name: "CeloScan",
			url: "https://alfajores.celoscan.io/"
		}
	},
	testnet: !0
}, _ = {
	id: 314,
	name: "Filecoin - Mainnet",
	network: "filecoin-mainnet",
	nativeCurrency: {
		decimals: 18,
		name: "filecoin",
		symbol: "FIL"
	},
	rpcUrls: {
		default: { http: ["https://api.node.glif.io/rpc/v1"] },
		public: { http: ["https://api.node.glif.io/rpc/v1"] }
	},
	blockExplorers: {
		default: {
			name: "Filfox",
			url: "https://filfox.info/en"
		},
		filscan: {
			name: "Filscan",
			url: "https://filscan.io"
		},
		filscout: {
			name: "Filscout",
			url: "https://filscout.io/en"
		},
		glif: {
			name: "Glif",
			url: "https://explorer.glif.io"
		}
	}
}, v = {
	id: 314159,
	name: "Filecoin - Calibration testnet",
	network: "filecoin-calibration",
	nativeCurrency: {
		decimals: 18,
		name: "testnet filecoin",
		symbol: "tFIL"
	},
	rpcUrls: {
		default: { http: ["https://api.calibration.node.glif.io/rpc/v1"] },
		public: { http: ["https://api.calibration.node.glif.io/rpc/v1"] }
	},
	blockExplorers: { default: {
		name: "Filscan",
		url: "https://calibration.filscan.io"
	} }
}, y = {
	id: 17069,
	name: "Garnet Holesky",
	network: "garnet-holesky",
	nativeCurrency: {
		name: "ETH",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		default: { http: ["https://rpc.garnetchain.com"] },
		public: { http: ["https://rpc.garnetchain.com"] }
	},
	blockExplorers: { default: {
		name: "Blockscout",
		url: "https://explorer.garnetchain.com"
	} }
}, b = {
	id: 43419,
	name: "Gunz Mainnet",
	network: "gunz",
	nativeCurrency: {
		name: "GUN",
		symbol: "GUN",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://gunz-mainnet.rpc.privy.systems"] },
		default: { http: ["https://rpc.gunzchain.io/ext/bc/2M47TxWHGnhNtq6pM5zPXdATBtuqubxn5EPFgFmEawCQr9WFML/rpc"] },
		public: { http: ["https://rpc.gunzchain.io/ext/bc/2M47TxWHGnhNtq6pM5zPXdATBtuqubxn5EPFgFmEawCQr9WFML/rpc"] }
	},
	blockExplorers: { default: {
		name: "Gunz Explorer",
		url: "https://gunzscan.io"
	} }
}, x = {
	id: 17e3,
	name: "Holesky",
	network: "holesky",
	nativeCurrency: {
		name: "ETH",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		default: { http: ["https://ethereum-holesky.publicnode.com"] },
		public: { http: ["https://ethereum-holesky.publicnode.com"] }
	},
	blockExplorers: {
		etherscan: {
			name: "EtherScan",
			url: "https://holesky.etherscan.io"
		},
		default: {
			name: "EtherScan",
			url: "https://holesky.etherscan.io"
		}
	}
}, S = {
	id: 13371,
	name: "Immutable zkEVM",
	network: "immutable-zkevm",
	nativeCurrency: {
		name: "Immutable Coin",
		symbol: "IMX",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://immutable-mainnet.rpc.privy.systems"] },
		default: { http: ["https://rpc.immutable.com"] },
		public: { http: ["https://rpc.immutable.com"] }
	},
	blockExplorers: { default: {
		name: "Immutable Explorer",
		url: "https://explorer.immutable.com"
	} }
}, C = {
	id: 59144,
	network: "linea-mainnet",
	name: "Linea Mainnet",
	nativeCurrency: {
		name: "Linea Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		default: {
			http: ["https://rpc.linea.build"],
			webSocket: ["wss://rpc.linea.build"]
		},
		public: {
			http: ["https://rpc.linea.build"],
			webSocket: ["wss://rpc.linea.build"]
		}
	},
	blockExplorers: {
		default: {
			name: "Etherscan",
			url: "https://lineascan.build"
		},
		etherscan: {
			name: "Etherscan",
			url: "https://lineascan.build"
		}
	},
	testnet: !1
}, w = {
	id: 59140,
	network: "linea-testnet",
	name: "Linea Goerli Testnet",
	nativeCurrency: {
		name: "Linea Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		infura: {
			http: ["https://linea-goerli.infura.io/v3"],
			webSocket: ["wss://linea-goerli.infura.io/ws/v3"]
		},
		default: {
			http: ["https://rpc.goerli.linea.build"],
			webSocket: ["wss://rpc.goerli.linea.build"]
		},
		public: {
			http: ["https://rpc.goerli.linea.build"],
			webSocket: ["wss://rpc.goerli.linea.build"]
		}
	},
	blockExplorers: {
		default: {
			name: "Etherscan",
			url: "https://goerli.lineascan.build"
		},
		etherscan: {
			name: "Etherscan",
			url: "https://goerli.lineascan.build"
		}
	},
	testnet: !0
}, ee = {
	id: 42,
	network: "lukso",
	name: "LUKSO",
	nativeCurrency: {
		name: "LUKSO",
		symbol: "LYX",
		decimals: 18
	},
	rpcUrls: { default: {
		http: ["https://rpc.mainnet.lukso.network"],
		webSocket: ["wss://ws-rpc.mainnet.lukso.network"]
	} },
	blockExplorers: { default: {
		name: "LUKSO Mainnet Explorer",
		url: "https://explorer.execution.mainnet.lukso.network"
	} }
}, te = {
	id: 1,
	network: "homestead",
	name: "Ethereum",
	nativeCurrency: {
		name: "Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://mainnet.rpc.privy.systems"] },
		alchemy: {
			http: ["https://eth-mainnet.g.alchemy.com/v2"],
			webSocket: ["wss://eth-mainnet.g.alchemy.com/v2"]
		},
		infura: {
			http: ["https://mainnet.infura.io/v3"],
			webSocket: ["wss://mainnet.infura.io/ws/v3"]
		},
		default: { http: ["https://cloudflare-eth.com"] },
		public: { http: ["https://cloudflare-eth.com"] }
	},
	blockExplorers: {
		etherscan: {
			name: "Etherscan",
			url: "https://etherscan.io"
		},
		default: {
			name: "Etherscan",
			url: "https://etherscan.io"
		}
	}
}, T = {
	id: 1088,
	name: "Metis Andromeda",
	network: "metis",
	nativeCurrency: {
		name: "Metis",
		symbol: "METIS",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://metis-mainnet.rpc.privy.systems"] },
		default: { http: ["https://andromeda.metis.io/?owner=1088", "https://metis-mainnet.public.blastapi.io"] },
		public: { http: ["https://andromeda.metis.io/?owner=1088", "https://metis-mainnet.public.blastapi.io"] }
	},
	blockExplorers: { default: {
		name: "Metis Explorer",
		url: "https://explorer.metis.io"
	} }
}, E = {
	id: 10,
	name: "OP Mainnet",
	network: "optimism",
	nativeCurrency: {
		name: "Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://optimism-mainnet.rpc.privy.systems"] },
		alchemy: {
			http: ["https://opt-mainnet.g.alchemy.com/v2"],
			webSocket: ["wss://opt-mainnet.g.alchemy.com/v2"]
		},
		infura: {
			http: ["https://optimism-mainnet.infura.io/v3"],
			webSocket: ["wss://optimism-mainnet.infura.io/ws/v3"]
		},
		default: { http: ["https://mainnet.optimism.io"] },
		public: { http: ["https://mainnet.optimism.io"] }
	},
	blockExplorers: {
		etherscan: {
			name: "Etherscan",
			url: "https://optimistic.etherscan.io"
		},
		default: {
			name: "Optimism Explorer",
			url: "https://explorer.optimism.io"
		}
	}
}, ne = {
	id: 0xaa37dc,
	name: "Optimism Sepolia",
	network: "optimism-sepolia",
	nativeCurrency: {
		name: "Sepolia Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://optimism-sepolia.rpc.privy.systems"] },
		default: { http: ["https://sepolia.optimism.io"] },
		public: { http: ["https://sepolia.optimism.io"] },
		infura: { http: ["https://optimism-sepolia.infura.io/v3"] }
	},
	blockExplorers: { default: {
		name: "Blockscout",
		url: "https://optimism-sepolia.blockscout.com"
	} },
	testnet: !0
}, re = {
	id: 137,
	name: "Polygon Mainnet",
	network: "polygon",
	nativeCurrency: {
		name: "POL",
		symbol: "POL",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://polygon-mainnet.rpc.privy.systems"] },
		alchemy: {
			http: ["https://polygon-mainnet.g.alchemy.com/v2"],
			webSocket: ["wss://polygon-mainnet.g.alchemy.com/v2"]
		},
		infura: {
			http: ["https://polygon-mainnet.infura.io/v3"],
			webSocket: ["wss://polygon-mainnet.infura.io/ws/v3"]
		},
		default: { http: ["https://polygon-rpc.com"] },
		public: { http: ["https://polygon-rpc.com"] }
	},
	blockExplorers: {
		etherscan: {
			name: "PolygonScan",
			url: "https://polygonscan.com"
		},
		default: {
			name: "PolygonScan",
			url: "https://polygonscan.com"
		}
	}
}, ie = {
	id: 80002,
	name: "Polygon Amoy",
	network: "polygon-amoy",
	nativeCurrency: {
		name: "POL",
		symbol: "POL",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://polygon-amoy.rpc.privy.systems"] },
		infura: {
			http: ["https://polygon-amoy.infura.io/v3"],
			webSocket: ["wss://polygon-amoy.infura.io/ws/v3"]
		},
		default: { http: ["https://rpc-amoy.polygon.technology"] }
	},
	blockExplorers: { default: {
		name: "OK LINK",
		url: "https://www.oklink.com/amoy"
	} },
	testnet: !0
}, ae = {
	id: 690,
	name: "Redstone",
	network: "redstone",
	nativeCurrency: {
		name: "ETH",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		default: { http: ["https://rpc.redstonechain.com"] },
		public: { http: ["https://rpc.redstonechain.com"] }
	},
	blockExplorers: { default: {
		name: "Blockscout",
		url: "https://explorer.redstone.xyz/"
	} }
}, D = {
	id: 0xaa36a7,
	network: "sepolia",
	name: "Sepolia",
	nativeCurrency: {
		name: "Sepolia Ether",
		symbol: "SEP",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://sepolia.rpc.privy.systems"] },
		alchemy: {
			http: ["https://eth-sepolia.g.alchemy.com/v2"],
			webSocket: ["wss://eth-sepolia.g.alchemy.com/v2"]
		},
		infura: {
			http: ["https://sepolia.infura.io/v3"],
			webSocket: ["wss://sepolia.infura.io/ws/v3"]
		},
		default: { http: ["https://rpc.sepolia.org"] },
		public: { http: ["https://rpc.sepolia.org"] }
	},
	blockExplorers: {
		etherscan: {
			name: "Etherscan",
			url: "https://sepolia.etherscan.io"
		},
		default: {
			name: "Etherscan",
			url: "https://sepolia.etherscan.io"
		}
	},
	testnet: !0
}, oe = {
	id: 1868,
	name: "Soneium Mainnet",
	network: "soneium",
	nativeCurrency: {
		name: "Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://soneium-mainnet.rpc.privy.systems"] },
		default: { http: ["https://rpc.soneium.org"] },
		public: { http: ["https://rpc.soneium.org"] }
	},
	blockExplorers: { default: {
		name: "Blockscout",
		url: "https://soneium.blockscout.com"
	} }
}, O = {
	id: 130,
	name: "Unichain",
	network: "unichain",
	nativeCurrency: {
		name: "Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://unichain-mainnet.rpc.privy.systems"] },
		default: { http: ["https://mainnet.unichain.org"] },
		public: { http: ["https://mainnet.unichain.org"] }
	},
	blockExplorers: { default: {
		name: "Uniscan",
		url: "https://uniscan.xyz"
	} }
}, se = {
	id: 7777777,
	name: "Zora",
	network: "zora",
	nativeCurrency: {
		decimals: 18,
		name: "Ether",
		symbol: "ETH"
	},
	rpcUrls: {
		privy: { http: ["https://zora-mainnet.rpc.privy.systems"] },
		default: {
			http: ["https://rpc.zora.energy"],
			webSocket: ["wss://rpc.zora.energy"]
		},
		public: {
			http: ["https://rpc.zora.energy"],
			webSocket: ["wss://rpc.zora.energy"]
		}
	},
	blockExplorers: { default: {
		name: "Explorer",
		url: "https://explorer.zora.energy"
	} }
}, k = [
	te,
	D,
	x,
	s,
	c,
	E,
	ne,
	re,
	ie,
	h,
	g,
	_,
	v,
	d,
	f,
	p,
	m,
	b,
	S,
	ee,
	C,
	w,
	T,
	l,
	u,
	oe,
	O,
	se,
	{
		id: 999,
		name: "Zora Goerli Testnet",
		network: "zora-testnet",
		nativeCurrency: {
			decimals: 18,
			name: "Zora Goerli",
			symbol: "ETH"
		},
		rpcUrls: {
			default: {
				http: ["https://testnet.rpc.zora.energy"],
				webSocket: ["wss://testnet.rpc.zora.energy"]
			},
			public: {
				http: ["https://testnet.rpc.zora.energy"],
				webSocket: ["wss://testnet.rpc.zora.energy"]
			}
		},
		blockExplorers: { default: {
			name: "Explorer",
			url: "https://testnet.explorer.zora.energy"
		} },
		testnet: !0
	},
	{
		id: 999999999,
		name: "Zora Sepolia",
		network: "zora-sepolia",
		nativeCurrency: {
			decimals: 18,
			name: "Zora Sepolia",
			symbol: "ETH"
		},
		rpcUrls: {
			default: {
				http: ["https://sepolia.rpc.zora.energy"],
				webSocket: ["wss://sepolia.rpc.zora.energy"]
			},
			public: {
				http: ["https://sepolia.rpc.zora.energy"],
				webSocket: ["wss://sepolia.rpc.zora.energy"]
			}
		},
		blockExplorers: { default: {
			name: "Zora Sepolia Explorer",
			url: "https://sepolia.explorer.zora.energy/"
		} },
		testnet: !0
	},
	ae,
	y
], ce = new Set(k.map((e) => e.id));
function le(e) {
	let t = e.filter((e) => !ce.has(e.id));
	return k.concat(t);
}
var ue = (e) => e.map((e) => {
	if (e.rpcUrls.privyWalletOverride) return e;
	let t = k.find((t) => t.id === e.id)?.rpcUrls.privy?.http[0];
	return t ? o(e, t) : e;
}), de = {
	id: 999,
	name: "HyperEVM Mainnet",
	network: "hyperevm",
	nativeCurrency: {
		name: "HYPE",
		symbol: "HYPE",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://hyperevm-mainnet.rpc.privy.systems"] },
		default: { http: ["https://rpc.hyperliquid.xyz/evm"] },
		public: { http: ["https://rpc.hyperliquid.xyz/evm"] }
	},
	blockExplorers: { default: {
		name: "HyperEVM Mainnet Explorer",
		url: ""
	} }
}, fe = {
	id: 143,
	name: "Monad",
	network: "monad",
	nativeCurrency: {
		name: "Monad",
		symbol: "MON",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://monad-mainnet.rpc.privy.systems"] },
		default: { http: ["https://rpc.monad.xyz"] },
		public: { http: ["https://rpc.monad.xyz"] }
	},
	blockExplorers: { default: {
		name: "Monadscan",
		url: "https://mainnet-beta.monvision.io"
	} }
}, A = {
	id: 4217,
	network: "tempo",
	name: "Tempo",
	nativeCurrency: {
		name: "USD",
		symbol: "USD",
		decimals: 6
	},
	rpcUrls: {
		default: {
			http: ["https://rpc.tempo.xyz"],
			webSocket: ["wss://rpc.tempo.xyz"]
		},
		public: {
			http: ["https://rpc.tempo.xyz"],
			webSocket: ["wss://rpc.tempo.xyz"]
		}
	},
	blockExplorers: { default: {
		name: "Tempo Explorer",
		url: "https://explore.tempo.xyz"
	} }
}, pe = {
	id: 42431,
	network: "tempo-testnet",
	name: "Tempo Testnet",
	nativeCurrency: {
		name: "USD",
		symbol: "USD",
		decimals: 6
	},
	rpcUrls: {
		default: {
			http: ["https://rpc.moderato.tempo.xyz"],
			webSocket: ["wss://rpc.moderato.tempo.xyz"]
		},
		public: {
			http: ["https://rpc.moderato.tempo.xyz"],
			webSocket: ["wss://rpc.moderato.tempo.xyz"]
		}
	},
	blockExplorers: { default: {
		name: "Tempo Explorer",
		url: "https://explore.testnet.tempo.xyz"
	} },
	testnet: !0
}, j = r();
function M(e) {
	"@babel/helpers - typeof";
	return M = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, M(e);
}
var me = /^\s+/, N = /\s+$/;
function P(e, t) {
	if (e ||= "", t ||= {}, e instanceof P) return e;
	if (!(this instanceof P)) return new P(e, t);
	var n = he(e);
	this._originalInput = e, this._r = n.r, this._g = n.g, this._b = n.b, this._a = n.a, this._roundA = Math.round(100 * this._a) / 100, this._format = t.format || n.format, this._gradientType = t.gradientType, this._r < 1 && (this._r = Math.round(this._r)), this._g < 1 && (this._g = Math.round(this._g)), this._b < 1 && (this._b = Math.round(this._b)), this._ok = n.ok;
}
P.prototype = {
	isDark: function() {
		return this.getBrightness() < 128;
	},
	isLight: function() {
		return !this.isDark();
	},
	isValid: function() {
		return this._ok;
	},
	getOriginalInput: function() {
		return this._originalInput;
	},
	getFormat: function() {
		return this._format;
	},
	getAlpha: function() {
		return this._a;
	},
	getBrightness: function() {
		var e = this.toRgb();
		return (e.r * 299 + e.g * 587 + e.b * 114) / 1e3;
	},
	getLuminance: function() {
		var e = this.toRgb(), t = e.r / 255, n = e.g / 255, r = e.b / 255, i = t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4, a = n <= .03928 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4, o = r <= .03928 ? r / 12.92 : ((r + .055) / 1.055) ** 2.4;
		return .2126 * i + .7152 * a + .0722 * o;
	},
	setAlpha: function(e) {
		return this._a = ze(e), this._roundA = Math.round(100 * this._a) / 100, this;
	},
	toHsv: function() {
		var e = ye(this._r, this._g, this._b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this._a
		};
	},
	toHsvString: function() {
		var e = ye(this._r, this._g, this._b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this._a == 1 ? "hsv(" + t + ", " + n + "%, " + r + "%)" : "hsva(" + t + ", " + n + "%, " + r + "%, " + this._roundA + ")";
	},
	toHsl: function() {
		var e = _e(this._r, this._g, this._b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this._a
		};
	},
	toHslString: function() {
		var e = _e(this._r, this._g, this._b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this._a == 1 ? "hsl(" + t + ", " + n + "%, " + r + "%)" : "hsla(" + t + ", " + n + "%, " + r + "%, " + this._roundA + ")";
	},
	toHex: function(e) {
		return xe(this._r, this._g, this._b, e);
	},
	toHexString: function(e) {
		return "#" + this.toHex(e);
	},
	toHex8: function(e) {
		return Se(this._r, this._g, this._b, this._a, e);
	},
	toHex8String: function(e) {
		return "#" + this.toHex8(e);
	},
	toRgb: function() {
		return {
			r: Math.round(this._r),
			g: Math.round(this._g),
			b: Math.round(this._b),
			a: this._a
		};
	},
	toRgbString: function() {
		return this._a == 1 ? "rgb(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ")" : "rgba(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ", " + this._roundA + ")";
	},
	toPercentageRgb: function() {
		return {
			r: Math.round(F(this._r, 255) * 100) + "%",
			g: Math.round(F(this._g, 255) * 100) + "%",
			b: Math.round(F(this._b, 255) * 100) + "%",
			a: this._a
		};
	},
	toPercentageRgbString: function() {
		return this._a == 1 ? "rgb(" + Math.round(F(this._r, 255) * 100) + "%, " + Math.round(F(this._g, 255) * 100) + "%, " + Math.round(F(this._b, 255) * 100) + "%)" : "rgba(" + Math.round(F(this._r, 255) * 100) + "%, " + Math.round(F(this._g, 255) * 100) + "%, " + Math.round(F(this._b, 255) * 100) + "%, " + this._roundA + ")";
	},
	toName: function() {
		return this._a === 0 ? "transparent" : this._a < 1 ? !1 : Le[xe(this._r, this._g, this._b, !0)] || !1;
	},
	toFilter: function(e) {
		var t = "#" + Ce(this._r, this._g, this._b, this._a), n = t, r = this._gradientType ? "GradientType = 1, " : "";
		if (e) {
			var i = P(e);
			n = "#" + Ce(i._r, i._g, i._b, i._a);
		}
		return "progid:DXImageTransform.Microsoft.gradient(" + r + "startColorstr=" + t + ",endColorstr=" + n + ")";
	},
	toString: function(e) {
		var t = !!e;
		e ||= this._format;
		var n = !1, r = this._a < 1 && this._a >= 0;
		return !t && r && (e === "hex" || e === "hex6" || e === "hex3" || e === "hex4" || e === "hex8" || e === "name") ? e === "name" && this._a === 0 ? this.toName() : this.toRgbString() : (e === "rgb" && (n = this.toRgbString()), e === "prgb" && (n = this.toPercentageRgbString()), (e === "hex" || e === "hex6") && (n = this.toHexString()), e === "hex3" && (n = this.toHexString(!0)), e === "hex4" && (n = this.toHex8String(!0)), e === "hex8" && (n = this.toHex8String()), e === "name" && (n = this.toName()), e === "hsl" && (n = this.toHslString()), e === "hsv" && (n = this.toHsvString()), n || this.toHexString());
	},
	clone: function() {
		return P(this.toString());
	},
	_applyModification: function(e, t) {
		var n = e.apply(null, [this].concat([].slice.call(t)));
		return this._r = n._r, this._g = n._g, this._b = n._b, this.setAlpha(n._a), this;
	},
	lighten: function() {
		return this._applyModification(De, arguments);
	},
	brighten: function() {
		return this._applyModification(Oe, arguments);
	},
	darken: function() {
		return this._applyModification(ke, arguments);
	},
	desaturate: function() {
		return this._applyModification(we, arguments);
	},
	saturate: function() {
		return this._applyModification(Te, arguments);
	},
	greyscale: function() {
		return this._applyModification(Ee, arguments);
	},
	spin: function() {
		return this._applyModification(Ae, arguments);
	},
	_applyCombination: function(e, t) {
		return e.apply(null, [this].concat([].slice.call(t)));
	},
	analogous: function() {
		return this._applyCombination(Pe, arguments);
	},
	complement: function() {
		return this._applyCombination(je, arguments);
	},
	monochromatic: function() {
		return this._applyCombination(Fe, arguments);
	},
	splitcomplement: function() {
		return this._applyCombination(Ne, arguments);
	},
	triad: function() {
		return this._applyCombination(Me, [3]);
	},
	tetrad: function() {
		return this._applyCombination(Me, [4]);
	}
}, P.fromRatio = function(e, t) {
	if (M(e) == "object") {
		var n = {};
		for (var r in e) e.hasOwnProperty(r) && (n[r] = r === "a" ? e[r] : z(e[r]));
		e = n;
	}
	return P(e, t);
};
function he(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = We(e)), M(e) == "object" && (V(e.r) && V(e.g) && V(e.b) ? (t = ge(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : V(e.h) && V(e.s) && V(e.v) ? (r = z(e.s), i = z(e.v), t = be(e.h, r, i), o = !0, s = "hsv") : V(e.h) && V(e.s) && V(e.l) && (r = z(e.s), a = z(e.l), t = ve(e.h, r, a), o = !0, s = "hsl"), e.hasOwnProperty("a") && (n = e.a)), n = ze(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
function ge(e, t, n) {
	return {
		r: F(e, 255) * 255,
		g: F(t, 255) * 255,
		b: F(n, 255) * 255
	};
}
function _e(e, t, n) {
	e = F(e, 255), t = F(t, 255), n = F(n, 255);
	var r = Math.max(e, t, n), i = Math.min(e, t, n), a, o, s = (r + i) / 2;
	if (r == i) a = o = 0;
	else {
		var c = r - i;
		switch (o = s > .5 ? c / (2 - r - i) : c / (r + i), r) {
			case e:
				a = (t - n) / c + (t < n ? 6 : 0);
				break;
			case t:
				a = (n - e) / c + 2;
				break;
			case n: a = (e - t) / c + 4;
		}
		a /= 6;
	}
	return {
		h: a,
		s: o,
		l: s
	};
}
function ve(e, t, n) {
	var r, i, a;
	e = F(e, 360), t = F(t, 100), n = F(n, 100);
	function o(e, t, n) {
		return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
	}
	if (t === 0) r = i = a = n;
	else {
		var s = n < .5 ? n * (1 + t) : n + t - n * t, c = 2 * n - s;
		r = o(c, s, e + 1 / 3), i = o(c, s, e), a = o(c, s, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function ye(e, t, n) {
	e = F(e, 255), t = F(t, 255), n = F(n, 255);
	var r = Math.max(e, t, n), i = Math.min(e, t, n), a, o, s = r, c = r - i;
	if (o = r === 0 ? 0 : c / r, r == i) a = 0;
	else {
		switch (r) {
			case e:
				a = (t - n) / c + (t < n ? 6 : 0);
				break;
			case t:
				a = (n - e) / c + 2;
				break;
			case n: a = (e - t) / c + 4;
		}
		a /= 6;
	}
	return {
		h: a,
		s: o,
		v: s
	};
}
function be(e, t, n) {
	e = F(e, 360) * 6, t = F(t, 100), n = F(n, 100);
	var r = Math.floor(e), i = e - r, a = n * (1 - t), o = n * (1 - i * t), s = n * (1 - (1 - i) * t), c = r % 6, l = [
		n,
		o,
		a,
		a,
		s,
		n
	][c], u = [
		s,
		n,
		n,
		o,
		a,
		a
	][c], d = [
		a,
		a,
		s,
		n,
		n,
		o
	][c];
	return {
		r: l * 255,
		g: u * 255,
		b: d * 255
	};
}
function xe(e, t, n, r) {
	var i = [
		R(Math.round(e).toString(16)),
		R(Math.round(t).toString(16)),
		R(Math.round(n).toString(16))
	];
	return r && i[0].charAt(0) == i[0].charAt(1) && i[1].charAt(0) == i[1].charAt(1) && i[2].charAt(0) == i[2].charAt(1) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function Se(e, t, n, r, i) {
	var a = [
		R(Math.round(e).toString(16)),
		R(Math.round(t).toString(16)),
		R(Math.round(n).toString(16)),
		R(He(r))
	];
	return i && a[0].charAt(0) == a[0].charAt(1) && a[1].charAt(0) == a[1].charAt(1) && a[2].charAt(0) == a[2].charAt(1) && a[3].charAt(0) == a[3].charAt(1) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function Ce(e, t, n, r) {
	return [
		R(He(r)),
		R(Math.round(e).toString(16)),
		R(Math.round(t).toString(16)),
		R(Math.round(n).toString(16))
	].join("");
}
P.equals = function(e, t) {
	return !e || !t ? !1 : P(e).toRgbString() == P(t).toRgbString();
}, P.random = function() {
	return P.fromRatio({
		r: Math.random(),
		g: Math.random(),
		b: Math.random()
	});
};
function we(e, t) {
	t = t === 0 ? 0 : t || 10;
	var n = P(e).toHsl();
	return n.s -= t / 100, n.s = I(n.s), P(n);
}
function Te(e, t) {
	t = t === 0 ? 0 : t || 10;
	var n = P(e).toHsl();
	return n.s += t / 100, n.s = I(n.s), P(n);
}
function Ee(e) {
	return P(e).desaturate(100);
}
function De(e, t) {
	t = t === 0 ? 0 : t || 10;
	var n = P(e).toHsl();
	return n.l += t / 100, n.l = I(n.l), P(n);
}
function Oe(e, t) {
	t = t === 0 ? 0 : t || 10;
	var n = P(e).toRgb();
	return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), P(n);
}
function ke(e, t) {
	t = t === 0 ? 0 : t || 10;
	var n = P(e).toHsl();
	return n.l -= t / 100, n.l = I(n.l), P(n);
}
function Ae(e, t) {
	var n = P(e).toHsl(), r = (n.h + t) % 360;
	return n.h = r < 0 ? 360 + r : r, P(n);
}
function je(e) {
	var t = P(e).toHsl();
	return t.h = (t.h + 180) % 360, P(t);
}
function Me(e, t) {
	if (isNaN(t) || t <= 0) throw Error("Argument to polyad must be a positive number");
	for (var n = P(e).toHsl(), r = [P(e)], i = 360 / t, a = 1; a < t; a++) r.push(P({
		h: (n.h + a * i) % 360,
		s: n.s,
		l: n.l
	}));
	return r;
}
function Ne(e) {
	var t = P(e).toHsl(), n = t.h;
	return [
		P(e),
		P({
			h: (n + 72) % 360,
			s: t.s,
			l: t.l
		}),
		P({
			h: (n + 216) % 360,
			s: t.s,
			l: t.l
		})
	];
}
function Pe(e, t, n) {
	t ||= 6, n ||= 30;
	var r = P(e).toHsl(), i = 360 / n, a = [P(e)];
	for (r.h = (r.h - (i * t >> 1) + 720) % 360; --t;) r.h = (r.h + i) % 360, a.push(P(r));
	return a;
}
function Fe(e, t) {
	t ||= 6;
	for (var n = P(e).toHsv(), r = n.h, i = n.s, a = n.v, o = [], s = 1 / t; t--;) o.push(P({
		h: r,
		s: i,
		v: a
	})), a = (a + s) % 1;
	return o;
}
P.mix = function(e, t, n) {
	n = n === 0 ? 0 : n || 50;
	var r = P(e).toRgb(), i = P(t).toRgb(), a = n / 100;
	return P({
		r: (i.r - r.r) * a + r.r,
		g: (i.g - r.g) * a + r.g,
		b: (i.b - r.b) * a + r.b,
		a: (i.a - r.a) * a + r.a
	});
}, P.readability = function(e, t) {
	var n = P(e), r = P(t);
	return (Math.max(n.getLuminance(), r.getLuminance()) + .05) / (Math.min(n.getLuminance(), r.getLuminance()) + .05);
}, P.isReadable = function(e, t, n) {
	var r = P.readability(e, t), i, a = !1;
	switch (i = Ge(n), i.level + i.size) {
		case "AAsmall":
		case "AAAlarge":
			a = r >= 4.5;
			break;
		case "AAlarge":
			a = r >= 3;
			break;
		case "AAAsmall": a = r >= 7;
	}
	return a;
}, P.mostReadable = function(e, t, n) {
	var r = null, i = 0, a, o, s, c;
	n ||= {}, o = n.includeFallbackColors, s = n.level, c = n.size;
	for (var l = 0; l < t.length; l++) a = P.readability(e, t[l]), a > i && (i = a, r = P(t[l]));
	return P.isReadable(e, r, {
		level: s,
		size: c
	}) || !o ? r : (n.includeFallbackColors = !1, P.mostReadable(e, ["#fff", "#000"], n));
};
var Ie = P.names = {
	aliceblue: "f0f8ff",
	antiquewhite: "faebd7",
	aqua: "0ff",
	aquamarine: "7fffd4",
	azure: "f0ffff",
	beige: "f5f5dc",
	bisque: "ffe4c4",
	black: "000",
	blanchedalmond: "ffebcd",
	blue: "00f",
	blueviolet: "8a2be2",
	brown: "a52a2a",
	burlywood: "deb887",
	burntsienna: "ea7e5d",
	cadetblue: "5f9ea0",
	chartreuse: "7fff00",
	chocolate: "d2691e",
	coral: "ff7f50",
	cornflowerblue: "6495ed",
	cornsilk: "fff8dc",
	crimson: "dc143c",
	cyan: "0ff",
	darkblue: "00008b",
	darkcyan: "008b8b",
	darkgoldenrod: "b8860b",
	darkgray: "a9a9a9",
	darkgreen: "006400",
	darkgrey: "a9a9a9",
	darkkhaki: "bdb76b",
	darkmagenta: "8b008b",
	darkolivegreen: "556b2f",
	darkorange: "ff8c00",
	darkorchid: "9932cc",
	darkred: "8b0000",
	darksalmon: "e9967a",
	darkseagreen: "8fbc8f",
	darkslateblue: "483d8b",
	darkslategray: "2f4f4f",
	darkslategrey: "2f4f4f",
	darkturquoise: "00ced1",
	darkviolet: "9400d3",
	deeppink: "ff1493",
	deepskyblue: "00bfff",
	dimgray: "696969",
	dimgrey: "696969",
	dodgerblue: "1e90ff",
	firebrick: "b22222",
	floralwhite: "fffaf0",
	forestgreen: "228b22",
	fuchsia: "f0f",
	gainsboro: "dcdcdc",
	ghostwhite: "f8f8ff",
	gold: "ffd700",
	goldenrod: "daa520",
	gray: "808080",
	green: "008000",
	greenyellow: "adff2f",
	grey: "808080",
	honeydew: "f0fff0",
	hotpink: "ff69b4",
	indianred: "cd5c5c",
	indigo: "4b0082",
	ivory: "fffff0",
	khaki: "f0e68c",
	lavender: "e6e6fa",
	lavenderblush: "fff0f5",
	lawngreen: "7cfc00",
	lemonchiffon: "fffacd",
	lightblue: "add8e6",
	lightcoral: "f08080",
	lightcyan: "e0ffff",
	lightgoldenrodyellow: "fafad2",
	lightgray: "d3d3d3",
	lightgreen: "90ee90",
	lightgrey: "d3d3d3",
	lightpink: "ffb6c1",
	lightsalmon: "ffa07a",
	lightseagreen: "20b2aa",
	lightskyblue: "87cefa",
	lightslategray: "789",
	lightslategrey: "789",
	lightsteelblue: "b0c4de",
	lightyellow: "ffffe0",
	lime: "0f0",
	limegreen: "32cd32",
	linen: "faf0e6",
	magenta: "f0f",
	maroon: "800000",
	mediumaquamarine: "66cdaa",
	mediumblue: "0000cd",
	mediumorchid: "ba55d3",
	mediumpurple: "9370db",
	mediumseagreen: "3cb371",
	mediumslateblue: "7b68ee",
	mediumspringgreen: "00fa9a",
	mediumturquoise: "48d1cc",
	mediumvioletred: "c71585",
	midnightblue: "191970",
	mintcream: "f5fffa",
	mistyrose: "ffe4e1",
	moccasin: "ffe4b5",
	navajowhite: "ffdead",
	navy: "000080",
	oldlace: "fdf5e6",
	olive: "808000",
	olivedrab: "6b8e23",
	orange: "ffa500",
	orangered: "ff4500",
	orchid: "da70d6",
	palegoldenrod: "eee8aa",
	palegreen: "98fb98",
	paleturquoise: "afeeee",
	palevioletred: "db7093",
	papayawhip: "ffefd5",
	peachpuff: "ffdab9",
	peru: "cd853f",
	pink: "ffc0cb",
	plum: "dda0dd",
	powderblue: "b0e0e6",
	purple: "800080",
	rebeccapurple: "663399",
	red: "f00",
	rosybrown: "bc8f8f",
	royalblue: "4169e1",
	saddlebrown: "8b4513",
	salmon: "fa8072",
	sandybrown: "f4a460",
	seagreen: "2e8b57",
	seashell: "fff5ee",
	sienna: "a0522d",
	silver: "c0c0c0",
	skyblue: "87ceeb",
	slateblue: "6a5acd",
	slategray: "708090",
	slategrey: "708090",
	snow: "fffafa",
	springgreen: "00ff7f",
	steelblue: "4682b4",
	tan: "d2b48c",
	teal: "008080",
	thistle: "d8bfd8",
	tomato: "ff6347",
	turquoise: "40e0d0",
	violet: "ee82ee",
	wheat: "f5deb3",
	white: "fff",
	whitesmoke: "f5f5f5",
	yellow: "ff0",
	yellowgreen: "9acd32"
}, Le = P.hexNames = Re(Ie);
function Re(e) {
	var t = {};
	for (var n in e) e.hasOwnProperty(n) && (t[e[n]] = n);
	return t;
}
function ze(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function F(e, t) {
	Be(e) && (e = "100%");
	var n = Ve(e);
	return e = Math.min(t, Math.max(0, parseFloat(e))), n && (e = parseInt(e * t, 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e % t / parseFloat(t);
}
function I(e) {
	return Math.min(1, Math.max(0, e));
}
function L(e) {
	return parseInt(e, 16);
}
function Be(e) {
	return typeof e == "string" && e.indexOf(".") != -1 && parseFloat(e) === 1;
}
function Ve(e) {
	return typeof e == "string" && e.indexOf("%") != -1;
}
function R(e) {
	return e.length == 1 ? "0" + e : "" + e;
}
function z(e) {
	return e <= 1 && (e = e * 100 + "%"), e;
}
function He(e) {
	return Math.round(parseFloat(e) * 255).toString(16);
}
function Ue(e) {
	return L(e) / 255;
}
var B = function() {
	var e = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", t = "[\\s|\\(]+(" + e + ")[,|\\s]+(" + e + ")[,|\\s]+(" + e + ")\\s*\\)?", n = "[\\s|\\(]+(" + e + ")[,|\\s]+(" + e + ")[,|\\s]+(" + e + ")[,|\\s]+(" + e + ")\\s*\\)?";
	return {
		CSS_UNIT: new RegExp(e),
		rgb: RegExp("rgb" + t),
		rgba: RegExp("rgba" + n),
		hsl: RegExp("hsl" + t),
		hsla: RegExp("hsla" + n),
		hsv: RegExp("hsv" + t),
		hsva: RegExp("hsva" + n),
		hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
		hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
		hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
		hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
	};
}();
function V(e) {
	return !!B.CSS_UNIT.exec(e);
}
function We(e) {
	e = e.replace(me, "").replace(N, "").toLowerCase();
	var t = !1;
	if (Ie[e]) e = Ie[e], t = !0;
	else if (e == "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n;
	return (n = B.rgb.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = B.rgba.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = B.hsl.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = B.hsla.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = B.hsv.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = B.hsva.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = B.hex8.exec(e)) ? {
		r: L(n[1]),
		g: L(n[2]),
		b: L(n[3]),
		a: Ue(n[4]),
		format: t ? "name" : "hex8"
	} : (n = B.hex6.exec(e)) ? {
		r: L(n[1]),
		g: L(n[2]),
		b: L(n[3]),
		format: t ? "name" : "hex"
	} : (n = B.hex4.exec(e)) ? {
		r: L(n[1] + "" + n[1]),
		g: L(n[2] + "" + n[2]),
		b: L(n[3] + "" + n[3]),
		a: Ue(n[4] + "" + n[4]),
		format: t ? "name" : "hex8"
	} : (n = B.hex3.exec(e)) ? {
		r: L(n[1] + "" + n[1]),
		g: L(n[2] + "" + n[2]),
		b: L(n[3] + "" + n[3]),
		format: t ? "name" : "hex"
	} : !1;
}
function Ge(e) {
	var t, n;
	return e ||= {
		level: "AA",
		size: "small"
	}, t = (e.level || "AA").toUpperCase(), n = (e.size || "small").toLowerCase(), t !== "AA" && t !== "AAA" && (t = "AA"), n !== "small" && n !== "large" && (n = "small"), {
		level: t,
		size: n
	};
}
// node_modules/@privy-io/react-auth/dist/esm/internal-context-DQpxkTeh.mjs
var H = () => {
	throw Error("You need to wrap your application with the <PrivyProvider> initialized with your app id.");
}, Ke = (e) => () => {
	throw Error(e.trim());
}, qe = () => {}, Je = /*#__PURE__*/ (0, i.createContext)({
	setAuthenticated: H,
	setUser: H,
	setIsNewUser: H,
	isNewUserThisSession: !1,
	walletConnectionStatus: null,
	setWalletConnectionStatus: H,
	connectors: [],
	rpcConfig: { rpcUrls: {} },
	showFiatPrices: !0,
	chains: [],
	clientAnalyticsId: null,
	pendingTransaction: null,
	client: null,
	privy: null,
	appId: "notAdded",
	hideWalletUIs: { current: !1 },
	nativeTokenSymbolForChainId: H,
	initializeWalletProxy: H,
	getAuthMeta: H,
	getAuthFlow: H,
	closePrivyModal: H,
	openPrivyModal: H,
	connectWallet: H,
	initLoginWithWallet: H,
	loginWithWallet: H,
	initLoginWithFarcaster: H,
	loginWithFarcaster: H,
	loginWithCode: H,
	initLoginWithEmail: H,
	initLoginWithSms: H,
	initUpdateEmail: H,
	initUpdatePhone: H,
	resendEmailCode: H,
	resendSmsCode: H,
	initLoginWithHeadlessOAuth: H,
	loginWithHeadlessOAuth: H,
	crossAppAuthFlow: H,
	initLoginWithOAuth: H,
	loginWithOAuth: H,
	passkeyAuthState: { status: "initial" },
	setPasskeyAuthState: H,
	initSignupWithPasskey: H,
	signupWithPasskey: H,
	initLoginWithPasskey: H,
	loginWithPasskey: H,
	initLinkWithPasskey: H,
	linkWithPasskey: H,
	refreshSessionAndUser: H,
	walletProxy: null,
	createAnalyticsEvent: H,
	acceptTerms: H,
	getUsdTokenPrice: H,
	getUsdPriceForSol: H,
	getSplTokenMetadata: H,
	recoverEmbeddedWallet: H,
	updateWallets: H,
	fundWallet: H,
	openModal: H,
	setReadyToTrue: H,
	requestFarcasterSignerStatus: H,
	initLoginWithTelegram: H,
	loginWithTelegram: H,
	generateSiweMessage: H,
	generateSiweMessageForSmartWallet: H,
	loginWithSiwe: H,
	linkWithSiwe: H,
	linkSmartWallet: H,
	delegateWallet: H,
	revokeDelegatedWallets: H,
	connectCoinbaseSmartWallet: H,
	connectBaseAccount: H,
	initiateAccountTransfer: H,
	emailOtpState: { status: "initial" },
	setEmailOtpState: H,
	smsOtpState: { status: "initial" },
	setSmsOtpState: H,
	siweState: { status: "initial" },
	setSiweState: H,
	oAuthState: { status: "initial" },
	setOAuthState: H,
	telegramAuthState: { status: "initial" },
	setTelegramAuthState: H,
	isHeadlessOAuthLoading: !1,
	isHeadlessSigning: H,
	inProgressAuthFlowRef: { current: null },
	inProgressLoginOrLinkMethodRef: { current: null },
	baseAccountSdk: void 0,
	setBaseAccountSdk: H
}), Ye = () => (0, i.useContext)(Je), Xe = (e) => {
	let t, n = /* @__PURE__ */ new Set(), r = (e, r) => {
		let i = typeof e == "function" ? e(t) : e;
		if (!Object.is(i, t)) {
			let e = t;
			t = r ?? (typeof i != "object" || !i) ? i : Object.assign({}, t, i), n.forEach((n) => n(t, e));
		}
	}, i = () => t, a = {
		setState: r,
		getState: i,
		getInitialState: () => o,
		subscribe: (e) => (n.add(e), () => n.delete(e))
	}, o = t = e(r, i, a);
	return a;
}, Ze = ((e) => e ? Xe(e) : Xe), Qe = (e) => e;
function $e(e, t = Qe) {
	let n = i.useSyncExternalStore(e.subscribe, i.useCallback(() => t(e.getState()), [e, t]), () => t(e.getInitialState()));
	return i.useDebugValue(n), n;
}
var et = (e) => {
	let t = Ze(e), n = (e) => $e(t, e);
	return Object.assign(n, t), n;
}, tt = ((e) => e ? et(e) : et);
// node_modules/@privy-io/react-auth/dist/esm/user-BZiv2Qhr.mjs
function nt(e) {
	return typeof e == "string" && /^custom:[a-zA-Z0-9_-]+$/i.test(e);
}
var U = (e) => !!e.id && e.recoveryMethod === "privy-v2";
function W(e) {
	return e ? /* @__PURE__ */ new Date(1e3 * e) : null;
}
function G(e, t) {
	return e.slice().sort(((e, t) => (e.firstVerifiedAt?.getTime() ?? 0) - (t.firstVerifiedAt?.getTime() ?? 0))).find(((e) => e.type === t));
}
var K = (e) => e ? rt(e).find(((e) => e.walletIndex === 0)) ?? null : null, rt = (e) => e ? it(e, "ethereum") : [], it = (e, t) => e.linkedAccounts.filter(((e) => e.type === "wallet" && e.walletClientType === "privy" && !1 !== e.userCanSign && !e.imported && e.chainType === t)), at = (e) => e ? it(e, "solana") : [], ot = (e) => e ? at(e).find(((e) => e.walletIndex === 0)) ?? null : null, st = (e) => (e?.linkedAccounts ?? []).filter(((e) => e.type === "wallet" && e.walletClientType === "privy" && !1 !== e.userCanSign && e.imported && e.chainType === "ethereum")), ct = (e) => (e?.linkedAccounts ?? []).filter(((e) => e.type === "wallet" && e.imported && !1 !== e.userCanSign && e.walletClientType === "privy" && e.chainType === "solana")), lt = (e, t) => e?.linkedAccounts.find(((e) => e.type === "wallet" && e.walletClientType === "privy" && a(e.address, t))) || null, ut = (e, t) => e.find(((e) => a(e.address, t))) || null, dt = (e) => {
	let t = K(e), n = ot(e);
	return t && n && !U(n) && U(t) ? n : K(e) ?? ot(e);
}, ft = (e) => e.reduce(((e, t) => !e || t.walletIndex < e.walletIndex ? t : e), null), pt = (e) => ft(rt(e)), mt = (e) => ft(at(e));
function ht(e) {
	if (!e) return null;
	let t = function(e) {
		let t = [];
		for (let n of e) {
			let e = n.type;
			switch (n.type) {
				case "wallet":
					let r = {
						id: n.id,
						address: n.address,
						type: n.type,
						imported: n.imported,
						delegated: n.delegated,
						userCanSign: n.user_can_sign ?? !0,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at),
						chainType: n.chain_type,
						walletClientType: n.wallet_client_type,
						connectorType: n.connector_type,
						recoveryMethod: n.recovery_method,
						walletIndex: n.wallet_index,
						publicKey: n.public_key
					};
					t.push(r);
					break;
				case "smart_wallet":
					let i = {
						address: n.address,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at),
						smartWalletType: n.smart_wallet_type,
						smartWalletVersion: n.smart_wallet_version
					};
					t.push(i);
					break;
				case "cross_app":
					let a = {
						type: n.type,
						subject: n.subject,
						embeddedWallets: n.embedded_wallets,
						smartWallets: n.smart_wallets,
						providerApp: { id: n.provider_app_id },
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(a);
					break;
				case "email":
					let o = {
						address: n.address,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(o);
					break;
				case "phone":
					let s = {
						number: n.phoneNumber,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(s);
					break;
				case "google_oauth":
					let c = {
						subject: n.subject,
						email: n.email,
						name: n.name,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(c);
					break;
				case "spotify_oauth":
					let l = {
						subject: n.subject,
						email: n.email,
						name: n.name,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(l);
					break;
				case "instagram_oauth":
					let u = {
						subject: n.subject,
						username: n.username,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(u);
					break;
				case "twitter_oauth":
					let d = {
						subject: n.subject,
						username: n.username,
						name: n.name,
						type: n.type,
						profilePictureUrl: n.profile_picture_url,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(d);
					break;
				case "discord_oauth":
					let f = {
						subject: n.subject,
						username: n.username,
						email: n.email,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(f);
					break;
				case "github_oauth":
					let p = {
						subject: n.subject,
						username: n.username,
						name: n.name,
						email: n.email,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(p);
					break;
				case "tiktok_oauth":
					let m = {
						subject: n.subject,
						username: n.username,
						name: n.name,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(m);
					break;
				case "line_oauth":
					let h = {
						subject: n.subject,
						name: n.name,
						email: n.email,
						profilePictureUrl: n.profile_picture_url,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(h);
					break;
				case "twitch_oauth":
					let g = {
						subject: n.subject,
						username: n.username,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(g);
					break;
				case "linkedin_oauth":
					let _ = {
						subject: n.subject,
						name: n.name,
						email: n.email,
						vanityName: n.vanity_name,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(_);
					break;
				case "apple_oauth":
					let v = {
						subject: n.subject,
						email: n.email,
						type: n.type,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(v);
					break;
				case "custom_auth":
					t.push({
						type: n.type,
						customUserId: n.custom_user_id,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					});
					break;
				case "farcaster":
					let y = {
						type: n.type,
						fid: n.fid,
						ownerAddress: n.owner_address,
						displayName: n.display_name,
						username: n.username,
						bio: n.bio,
						pfp: n.profile_picture_url,
						url: n.homepage_url,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at),
						signerPublicKey: n.signer_public_key
					};
					t.push(y);
					break;
				case "passkey":
					let b = {
						type: n.type,
						enrolledInMfa: n.enrolled_in_mfa,
						credentialId: n.credential_id,
						publicKey: n.public_key,
						authenticatorName: n.authenticator_name,
						createdWithDevice: n.created_with_device,
						createdWithOs: n.created_with_os,
						createdWithBrowser: n.created_with_browser,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(b);
					break;
				case "telegram":
					let x = {
						type: n.type,
						telegramUserId: n.telegram_user_id,
						firstName: n.first_name,
						lastName: n.last_name,
						username: n.username,
						photoUrl: n.photo_url,
						firstVerifiedAt: W(n.first_verified_at),
						latestVerifiedAt: W(n.latest_verified_at)
					};
					t.push(x);
					break;
				default:
					if (nt(n.type)) {
						let e = {
							type: n.type,
							subject: n.subject,
							name: n.name,
							username: n.username,
							email: n.email,
							profilePictureUrl: n.profile_picture_url,
							firstVerifiedAt: W(n.first_verified_at),
							latestVerifiedAt: W(n.latest_verified_at)
						};
						t.push(e);
						break;
					}
					console.warn(`Unrecognized account type: ${e}. Please consider upgrading the Privy SDK.`);
			}
		}
		return t;
	}(e.linked_accounts), n = G(t.filter(((e) => e.type !== "wallet" || !1 !== e.userCanSign)), "wallet"), r = G(t, "smart_wallet"), i = G(t, "email"), a = G(t, "phone"), o = G(t, "google_oauth"), s = G(t, "twitter_oauth"), c = G(t, "discord_oauth"), l = G(t, "github_oauth"), u = G(t, "spotify_oauth"), d = G(t, "instagram_oauth"), f = G(t, "tiktok_oauth"), p = G(t, "line_oauth"), m = G(t, "twitch_oauth"), h = G(t, "linkedin_oauth"), g = G(t, "apple_oauth"), _ = G(t, "farcaster"), v = G(t, "telegram"), y = e.mfa_methods.map((({ type: e, verified_at: t }) => ({
		type: e,
		verifiedAt: W(t)
	})));
	return {
		id: e.id,
		createdAt: W(e.created_at),
		linkedAccounts: t,
		email: i && { address: i?.address },
		phone: a && { number: a?.number },
		wallet: n && {
			id: n.id,
			address: n.address,
			chainType: n.chainType,
			walletClientType: n.walletClientType,
			connectorType: n.connectorType,
			recoveryMethod: n.recoveryMethod,
			imported: n.imported,
			delegated: n.delegated,
			userCanSign: n.userCanSign,
			walletIndex: n.walletIndex,
			publicKey: n.publicKey
		},
		smartWallet: r && {
			address: r.address,
			smartWalletType: r.smartWalletType,
			smartWalletVersion: r.smartWalletVersion
		},
		google: o && {
			subject: o.subject,
			email: o.email,
			name: o.name
		},
		twitter: s && {
			subject: s.subject,
			username: s.username,
			name: s.name,
			profilePictureUrl: s.profilePictureUrl
		},
		discord: c && {
			subject: c.subject,
			username: c.username,
			email: c.email
		},
		github: l && {
			subject: l.subject,
			username: l.username,
			name: l.name,
			email: l.email
		},
		spotify: u && {
			subject: u.subject,
			email: u.email,
			name: u.name
		},
		instagram: d && {
			subject: d.subject,
			username: d.username
		},
		tiktok: f && {
			subject: f.subject,
			username: f.username,
			name: f.name
		},
		line: p && {
			subject: p.subject,
			name: p.name,
			email: p.email,
			profilePictureUrl: p.profilePictureUrl
		},
		twitch: m && {
			subject: m.subject,
			username: m.username
		},
		linkedin: h && {
			subject: h.subject,
			name: h.name,
			email: h.email,
			vanityName: h.vanityName
		},
		apple: g && {
			subject: g.subject,
			email: g.email
		},
		farcaster: _ && {
			fid: _.fid,
			ownerAddress: _.ownerAddress,
			displayName: _.displayName,
			username: _.username,
			bio: _.bio,
			pfp: _.pfp,
			url: _.url,
			signerPublicKey: _.signerPublicKey
		},
		telegram: v && {
			telegramUserId: v.telegramUserId,
			firstName: v.firstName,
			lastName: v.lastName,
			username: v.username,
			photoUrl: v.photoUrl
		},
		delegatedWallets: [],
		mfaMethods: y.map(((e) => e.type)),
		hasAcceptedTerms: e.has_accepted_terms ?? !1,
		isGuest: e.is_guest,
		customMetadata: e.custom_metadata
	};
}
var gt = "https://auth.privy.io", _t = 2e4, vt = 1400, yt = 2500, bt = 4e3, xt = "3.52.2", St = "privy:token", Ct = "privy-token", wt = "privy:refresh_token", Tt = "privy-refresh-token", Et = "privy:pat", Dt = "privy:id_token", Ot = "privy-id-token", kt = "privy-session", At = "privy:caid", jt = (e) => `privy:guest:${e}`, Mt = (e) => `privy:cross-app:${e}`, Nt = "privy:state_code", Pt = "privy:code_verifier", Ft = "privy:headless_oauth", It = "privy:oauth_disable_signup", Lt = (e) => `privy:wallet:${e}`, Rt = "privy:connections", zt = 12e4, Bt = 3e4, Vt = "https://api.moonpay.com/v1", Ht = "https://api.moonpay.com/v1", Ut = "pk_live_hirbpu0cVcLHrjktC9l7fbc9ctjv0SL", Wt = "pk_test_fqWjXZMSFwloh7orvJsRfjiUHXJqFzI", Gt = "deprecated", q = {
	appearance: {
		landingHeader: "Log in or sign up",
		theme: "light",
		walletList: [
			"detected_ethereum_wallets",
			"detected_solana_wallets",
			"metamask",
			"coinbase_wallet",
			"rainbow",
			"robinhood_wallet",
			"base_account",
			"wallet_connect",
			"phantom"
		]
	},
	walletConnectCloudProjectId: "34357d3c125c2bcf2ce2bc3309d98715",
	_render: { standalone: !1 },
	fundingMethodConfig: { moonpay: { useSandbox: !1 } }
}, Kt = /* @__PURE__ */ new Set(/* @__PURE__ */ "coinbase_wallet.base_account.cryptocom.metamask.okx_wallet.phantom.rainbow.uniswap.zerion.universal_profile.bybit_wallet.ronin_wallet.haha_wallet.wallet_connect.wallet_connect_qr.wallet_connect_qr_solana.detected_solana_wallets.detected_ethereum_wallets.rabby_wallet.safe.solflare.backpack.jupiter.binance.binanceus.bitget_wallet.kraken_wallet.robinhood_wallet".split(".")), qt = (e) => Kt.has(e), Jt = (e, t, n) => n.indexOf(e) === t, Yt = ({ input: e, overrides: t }) => t ? t.primary.concat(t.overflow ?? []).filter(qt).filter(Jt) : e ? e.filter(qt).filter(Jt) : q.appearance.walletList, Xt = /paymaster\.biconomy\.io\/api/i, Zt = {
	mode: "SPONSORED",
	calculateGasLimits: !0,
	expiryDuration: 300,
	sponsorshipInfo: {
		webhookData: {},
		smartAccountInfo: {
			name: "BICONOMY",
			version: "2.0.0"
		}
	}
}, Qt = (e, t) => e && Xt.test(e) ? Zt : t && t.policy_id ? { policyId: t.policy_id } : void 0;
function J(e, t) {
	let n = Math.max(0, Math.min(1, e.toHsl().l + t));
	return P({
		...e.toHsl(),
		l: n
	});
}
function Y(e, t) {
	let n = e.getLuminance(), r = t.getLuminance();
	return (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
}
function $t(e, t) {
	if (!e) {
		let e = t ? X : Z;
		return {
			accent: P(e.background.interactive),
			accentLight: P(e.background.interactive),
			accentHover: P(e.background["interactive-hover"]),
			accentDark: P(e.background["interactive-clicked"]),
			accentDarkest: P(e.background["interactive-disabled"])
		};
	}
	let n = P(e);
	return {
		accent: n,
		accentLight: J(n, .15),
		accentHover: J(n, .3),
		accentDark: J(n, -.06),
		accentDarkest: J(n, -.6)
	};
}
function en({ backgroundTheme: e, accentHex: t }) {
	let n, r;
	e === "light" ? n = !1 : e === "dark" ? n = !0 : (n = .5 >= P(e).getLuminance(), r = P(e).toHslString());
	let i = n ? "dark" : "light", a = n ? X : Z, { accent: o, accentLight: s, accentHover: c, accentDark: l, accentDarkest: u } = $t(t, n), d = P(function(e) {
		let t = P(Z.text.default), n = P(X.text.default), r = Y(e, t), i = Y(e, n), a = e.toHsl();
		return a.h >= 220 && a.h <= 300 && i >= 3 ? X.text.default : r > i ? Z.text.default : X.text.default;
	}(o)), f = Y(o, P(a.background.default)) >= 3;
	return {
		colorScheme: i,
		background: r || a.background.default,
		background2: a.background.elevated,
		background3: a.background.interactive,
		foreground: a.text.default,
		foreground2: a.text.muted,
		foreground3: a.text.placeholder,
		foreground4: a.border.default,
		accent: o.toHslString(),
		accentLight: s.toHslString(),
		accentHover: c.toHslString(),
		accentDark: l.toHslString(),
		accentDarkest: u.toHslString(),
		foregroundAccent: d.toHslString(),
		success: a.background.success,
		successDark: a.text.success,
		successLight: a.background.success,
		error: a.text.error,
		errorLight: a.background.error,
		warn: a.background.warning,
		warnLight: a.background.warning,
		warningDark: a.text.warning,
		errorDark: a.text.error,
		successBg: a.background.success,
		errorBg: a.background.error,
		errorBgHover: a.background["error-hover"],
		warnBg: a.background.warning,
		infoBg: a.background.info,
		infoBgHover: a.background["info-hover"],
		borderDefault: a.border.default,
		borderHover: a.border["default-hover"],
		borderFocus: a.border.focused,
		borderError: a.border.error,
		borderSuccess: a.border.success,
		borderWarning: a.border.warning,
		borderInfo: a.border.info,
		borderInteractive: a.border.interactive,
		borderInteractiveHover: a.border["interactive-hover"],
		backgroundHover: a.background["default-hover"],
		backgroundClicked: a.background["default-clicked"],
		backgroundDisabled: a.background["default-disabled"],
		backgroundInteractive: a.background.interactive,
		backgroundInteractiveHover: a.background["interactive-hover"],
		backgroundInteractiveClicked: a.background["interactive-clicked"],
		backgroundInteractiveDisabled: a.background["interactive-disabled"],
		foregroundHover: a.text.default,
		foregroundClicked: a.text.default,
		foregroundDisabled: a.text["default-disabled"],
		foregroundInteractive: a.text.interactive,
		foregroundInteractiveHover: a.text["interactive-hover"],
		accentHasGoodContrast: f ? "1" : "0",
		linkNavigationColor: f ? o.toHslString() : a.text.default,
		linkNavigationDecoration: f ? "none" : "underline",
		iconDefault: a.icon.default,
		iconMuted: a.icon.muted,
		iconSubtle: a.icon.subtle,
		iconInverse: a.icon.inverse,
		iconSuccess: a.icon.success,
		iconWarning: a.icon.warning,
		iconError: a.icon.error,
		iconInteractive: a.icon.interactive,
		iconDefaultHover: a.icon["default-hover"],
		iconMutedHover: a.icon["muted-hover"],
		iconSubtleHover: a.icon["subtle-hover"],
		iconDefaultClicked: a.icon["default-clicked"],
		iconMutedClicked: a.icon["muted-clicked"],
		iconSubtleClicked: a.icon["subtle-clicked"],
		iconDefaultDisabled: a.icon["default-disabled"],
		iconMutedDisabled: a.icon["muted-disabled"],
		iconSubtleDisabled: a.icon["subtle-disabled"],
		iconErrorHover: a.icon["error-hover"],
		iconInteractiveHover: a.icon["interactive-hover"],
		iconErrorClicked: a.icon["error-clicked"],
		iconInteractiveClicked: a.icon["interactive-clicked"],
		iconMutedDisabledAlt: a.icon["muted-disabled"],
		iconSubtleDisabledAlt: a.icon["subtle-disabled"],
		shadow: a.shadow.elevation
	};
}
var X = {
	background: {
		default: "#020713",
		elevated: "#1A2230",
		"default-hover": "#101724",
		"default-clicked": "#1A2230",
		"default-disabled": "#020713",
		success: "#0E3E2D",
		warning: "#373827",
		error: "#2E0C18",
		interactive: "#8B86FF",
		"error-hover": "#441821",
		"interactive-hover": "#7B73E5",
		"interactive-clicked": "#6560CC",
		"interactive-disabled": "#141824",
		info: "#1F2937",
		"info-hover": "#141824"
	},
	icon: {
		default: "#F8F8F8",
		muted: "#9BA2AE",
		subtle: "#7B8491",
		inverse: "#020713",
		success: "#88E3B5",
		warning: "#FDF27B",
		error: "#EF4444",
		interactive: "#88B6FF",
		"default-hover": "#F8F8F8",
		"muted-hover": "#AEB3BD",
		"subtle-hover": "#8B939E",
		"default-clicked": "#F8F8F8",
		"muted-clicked": "#9097A5",
		"subtle-clicked": "#78818E",
		"default-disabled": "#404452",
		"muted-disabled": "#404452",
		"subtle-disabled": "#404452",
		"error-hover": "#F05555",
		"interactive-hover": "#7B73E5",
		"error-clicked": "#EF4444",
		"interactive-clicked": "#6560CC"
	},
	text: {
		default: "#F8F8F8",
		muted: "#9BA2AE",
		placeholder: "#7B8491",
		success: "#ACEECB",
		warning: "#FEF9A0",
		error: "#FCA5A5",
		interactive: "#A29EFF",
		"default-disabled": "#404452",
		"interactive-hover": "#8C88E5"
	},
	border: {
		default: "#1F2937",
		interactive: "#88B0FF",
		focused: "#F8F8FC",
		info: "#5B83D3",
		success: "#317056",
		warning: "#FBBF24",
		error: "#F87171",
		"default-hover": "#34304A",
		"interactive-hover": "#88B0FF"
	},
	shadow: { elevation: "rgb(55 65 81 / 15%)" }
}, Z = {
	background: {
		default: "#FFFFFF",
		elevated: "#F1F2F9",
		"default-hover": "#F8F9FC",
		"default-clicked": "#F1F2F9",
		"default-disabled": "#FFFFFF",
		success: "#DCFCE7",
		warning: "#FEF3C7",
		error: "#FEE2E2",
		interactive: "#5B4FFF",
		"error-hover": "#FECACA",
		"interactive-hover": "#4F46E5",
		"interactive-clicked": "#4338CA",
		"interactive-disabled": "#F1F2F9",
		info: "#E0E7FF",
		"info-hover": "#EEF2FF"
	},
	icon: {
		default: "#110F2A",
		muted: "#64668B",
		subtle: "#9498B8",
		inverse: "#FFFFFF",
		success: "#33B287",
		warning: "#F59E0B",
		error: "#EF4444",
		interactive: "#564FFF",
		"default-hover": "#1D1B35",
		"muted-hover": "#64668B",
		"subtle-hover": "#888AAE",
		"default-clicked": "#060C23",
		"muted-clicked": "#64668B",
		"subtle-clicked": "#788804",
		"default-disabled": "#CBCDE1",
		"muted-disabled": "#CBCDE1",
		"subtle-disabled": "#CBCDE1",
		"error-hover": "#F06060",
		"interactive-hover": "#4F46E5",
		"error-clicked": "#DC3838",
		"interactive-clicked": "#2BA482"
	},
	text: {
		default: "#040217",
		muted: "#64668B",
		placeholder: "#9498B8",
		success: "#135638",
		warning: "#906218",
		error: "#991B1B",
		interactive: "#5B4FFF",
		"default-disabled": "#CBCDE1",
		"interactive-hover": "#5B4FFF"
	},
	border: {
		default: "#E2E3F0",
		interactive: "#5B4FFF",
		focused: "#949DF9",
		info: "#F1F2F9",
		success: "#87D7B7",
		warning: "#FACD63",
		error: "#F69393",
		"default-hover": "#E2E3F0",
		"interactive-hover": "#5B4FFF"
	},
	shadow: { elevation: "rgb(55 65 81 / 15%)" }
}, tn = [
	"sms",
	"totp",
	"passkey"
], nn = /* @__PURE__ */ "metamask,phantom,brave_wallet,rainbow,uniswap_wallet_extension,uniswap_extension,rabby_wallet,bybit_wallet,ronin_wallet,haha_wallet,crypto.com_wallet_extension,crypto.com_onchain,binance,bitget_wallet,coinbase_wallet,coinbase_smart_wallet,base_account,metamask,trust,safe,rainbow,uniswap,zerion,argent,spot,omni,cryptocom,blockchain,safepal,bitget_wallet,zengo,1inch,binance,exodus,mew_wallet,alphawallet,keyring_pro,mathwallet,unstoppable,obvious,ambire,internet_money_wallet,coin98,abc_wallet,arculus_wallet,haha,cling_wallet,broearn,copiosa,burrito_wallet,enjin_wallet,plasma_wallet,avacus,bee,pitaka,pltwallet,minerva,kryptogo,prema,slingshot,kriptonio,timeless,secux,bitizen,blocto,okx_wallet,safemoon,rabby_wallet,bybit_wallet,ronin_wallet,haha_wallet,privy,unknown,phantom,solflare,glow,backpack,jupiter,mobile_wallet_adapter".split(",");
function rn(e, t, n, r, i) {
	let a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C = n ? console.warn : () => {}, w = [];
	if (t?.loginMethods) for (let e of (a = t.loginMethods.includes("email"), o = t.loginMethods.includes("sms"), c = t.loginMethods.includes("wallet"), l = t.loginMethods.includes("google"), u = t.loginMethods.includes("twitter"), d = t.loginMethods.includes("discord"), h = t.loginMethods.includes("spotify"), g = t.loginMethods.includes("instagram"), f = t.loginMethods.includes("tiktok"), p = t.loginMethods.includes("line"), m = t.loginMethods.includes("twitch"), v = t.loginMethods.includes("github"), _ = t.loginMethods.includes("linkedin"), y = t.loginMethods.includes("apple"), b = t.loginMethods.includes("farcaster"), x = t.loginMethods.includes("telegram"), s = t.loginMethods.includes("passkey"), t.loginMethods)) typeof e == "string" && e.startsWith("privy:") && w.push(e);
	else a = e.email_auth, o = e.sms_auth, c = e.wallet_auth || e.solana_wallet_auth, l = e.google_oauth, u = e.twitter_oauth, d = e.discord_oauth, v = e.github_oauth, h = e.spotify_oauth, g = e.instagram_oauth, f = e.tiktok_oauth, p = e.line_oauth, m = e.twitch_oauth, _ = e.linkedin_oauth, y = e.apple_oauth, b = e.farcaster_auth, x = e.telegram_auth || e.telegram_oauth, s = e.passkey_auth, S = e.custom_jwt_auth;
	e.passkey_auth && (s = !0), typeof window < "u" && typeof window.PublicKeyCredential != "function" && (s = !1);
	let ee = [a, o].filter(Boolean), T = [
		l,
		u,
		d,
		v,
		h,
		g,
		f,
		p,
		m,
		_,
		y,
		b,
		x
	].filter(Boolean), E = [c].filter(Boolean), ne = t?.loginMethods?.includes("passkey") ?? !1, re = e.passkeys_for_signup_enabled ?? !1, ie = [s && (re || ne)].filter(Boolean), ae = [S].filter(Boolean);
	if (ee.length + T.length + E.length + ie.length + ae.length + w.length === 0) throw Error("You must enable at least one login method");
	let D = t?.appearance?.showWalletLoginFirst === void 0 ? e.show_wallet_login_first : t?.appearance?.showWalletLoginFirst;
	D && E.length === 0 ? (C("You should only enable `showWalletLoginFirst` when `wallet` logins are also enabled. `showWalletLoginFirst` has been set to false"), D = !1) : D || T.length + ee.length !== 0 || (C("You should only disable `showWalletLoginFirst` when `email`, `sms`, or social logins are also enabled. `showWalletLoginFirst` has been set to true"), D = !0);
	let oe = t?.externalWallets?.walletConnect?.enabled ?? !0;
	t?.loginMethods && t.loginMethodsAndOrder && C("You should only configure one of `loginMethods` or `loginMethodsAndOrder`");
	let O = Yt({
		input: t?.appearance?.walletList,
		overrides: t?.loginMethodsAndOrder
	});
	if ((O.includes("wallet_connect_qr") || O.includes("wallet_connect")) && O.includes("wallet_connect_qr_solana")) throw Error("wallet_connect_qr and wallet_connect_qr_solana cannot both be present in walletList due to WalletConnect session conflicts.");
	let se = (({ input: e }) => {
		if (!e || !e.primary[0]) return;
		let t = [e.primary[0]], n = [];
		for (let n of (e.primary.length > 4 && console.warn("You should not specify greater than 4 login methods in `loginMethodsAndOrder.primary`"), e.primary.slice(1))) t.includes(n) ? console.warn(`Duplicated login method: ${n}`) : t.push(n);
		for (let r of e.overflow ?? []) t.includes(r) || n.includes(r) ? console.warn(`Duplicated login method: ${r}`) : n.push(r);
		return {
			primary: t,
			overflow: n
		};
	})({ input: t?.loginMethodsAndOrder }), ce = t?.intl?.defaultCountry ?? "US", { chains: le, defaultChain: de } = function({ supportedChains: e, defaultChainFromConfig: t }) {
		let n;
		if (e) {
			if (e.length === 0) throw Error("`supportedChains` must contain at least one chain");
			n = ue(e);
		} else n = [...k];
		let r = e ? n[0] : te, i = t ?? r;
		if (!n.find(((e) => e.id === i.id))) throw Error("`defaultChain` must be included in `supportedChains`");
		return {
			chains: n,
			defaultChain: i
		};
	}({
		supportedChains: t?.supportedChains,
		defaultChainFromConfig: t?.defaultChain
	}), fe = !!t?.defaultChain, A = t?.customAuth?.getCustomAccessToken && !1 !== t?.customAuth?.enabled, pe = A ? "all-users" : e.embedded_wallet_config.ethereum.create_on_login, j = e.embedded_wallet_config.solana.create_on_login;
	e.solana_wallet_auth && !t?.externalWallets?.solana?.connectors && console.warn("App configuration has Solana wallet login enabled, but no Solana wallet connectors have been passed to Privy. Make sure to pass Solana connectors to the `config.externalWallets.solana.connectors` field of the `PrivyProvider`");
	let M = e.telegram_auth_config ? {
		botId: e.telegram_auth_config.bot_id,
		botName: e.telegram_auth_config.bot_name,
		linkEnabled: e.telegram_auth_config.link_enabled,
		seamlessAuthEnabled: e.telegram_auth_config.seamless_auth_enabled
	} : void 0, me = e.funding_config ? {
		methods: e.funding_config.methods,
		options: e.funding_config.options,
		defaultRecommendedAmount: e.funding_config.default_recommended_amount,
		defaultRecommendedCurrency: e.funding_config.default_recommended_currency,
		promptFundingOnWalletCreation: e.funding_config.prompt_funding_on_wallet_creation,
		crossChainBridgingEnabled: e.funding_config.cross_chain_bridging_enabled
	} : void 0, N = e.smart_wallet_config;
	return {
		id: e.id,
		appClientId: i,
		name: e.name,
		legalName: e.legal_name ?? null,
		scriptNonce: t?.scriptNonce,
		allowlistConfig: {
			errorTitle: e.allowlist_config.error_title,
			errorDetail: e.allowlist_config.error_detail,
			errorCtaText: e.allowlist_config.cta_text,
			errorCtaLink: e.allowlist_config.cta_link
		},
		legacyWalletUiConfig: e.legacy_wallet_ui_config,
		appearance: {
			logo: t?.appearance?.logo ?? e.logo_url ?? void 0,
			emailDomain: t?.appearance?.emailDomain,
			landingHeader: t?.appearance?.landingHeader ?? q.appearance.landingHeader,
			loginMessage: typeof t?.appearance?.loginMessage == "string" ? t?.appearance?.loginMessage.slice(0, 100) : t?.appearance?.loginMessage,
			footerLogo: t?.appearance?.footerLogo,
			palette: en({
				backgroundTheme: t?.appearance?.theme ?? q.appearance.theme,
				accentHex: t?.appearance?.accentColor ?? e.accent_color
			}),
			loginGroupPriority: D ? "web3-first" : "web2-first",
			hideDirectWeb2Inputs: !!t?.appearance?.hideDirectWeb2Inputs,
			walletList: O,
			walletChainType: t?.appearance?.walletChainType ?? (({ evmWalletAuth: e, solanaWalletAuth: t }) => e && t ? "ethereum-and-solana" : e ? "ethereum-only" : t ? "solana-only" : "ethereum-only")({
				evmWalletAuth: e.wallet_auth ?? !1,
				solanaWalletAuth: e.solana_wallet_auth ?? !1
			})
		},
		loginMethods: {
			wallet: c,
			email: a,
			sms: o,
			passkey: s,
			google: l,
			twitter: u,
			discord: d,
			github: v,
			spotify: h,
			instagram: g,
			tiktok: f,
			line: p,
			twitch: m,
			linkedin: _,
			apple: y,
			farcaster: b,
			telegram: x
		},
		globalDisablePasskeys: t?.globalDisablePasskeys ?? !1,
		customOAuthProviders: (e.custom_oauth_providers ?? []).filter(((e) => !1 !== e.enabled)),
		crossAppProviders: w,
		disablePlusEmails: e.disable_plus_emails,
		loginMethodsAndOrder: se,
		legal: {
			termsAndConditionsUrl: t?.legal?.termsAndConditionsUrl ?? e.terms_and_conditions_url,
			privacyPolicyUrl: t?.legal?.privacyPolicyUrl ?? e.privacy_policy_url,
			requireUsersAcceptTerms: e.require_users_accept_terms ?? !1
		},
		walletConnectCloudProjectId: t?.walletConnectCloudProjectId ?? e.wallet_connect_cloud_project_id ?? q.walletConnectCloudProjectId,
		rpcConfig: {
			rpcUrls: {},
			rpcTimeouts: t?.externalWallets?.signatureRequestTimeouts ?? {}
		},
		chains: le,
		defaultChain: de,
		intl: {
			defaultCountry: ce,
			textLocalization: t?.intl?.textLocalization
		},
		shouldEnforceDefaultChainOnConnect: fe,
		captcha: {
			enabledProvider: e.enabled_captcha_provider ?? null,
			siteKey: e.captcha_site_key
		},
		externalWallets: {
			coinbaseWallet: { config: {
				appName: e.name,
				appLogoUrl: e.logo_url,
				preference: {
					options: "all",
					...t?.externalWallets?.coinbaseWallet?.config?.preference
				},
				...t?.externalWallets?.coinbaseWallet?.config
			} },
			baseAccount: { config: {
				appName: e.name,
				appLogoUrl: e.logo_url,
				...t?.externalWallets?.baseAccount?.config,
				preference: {
					...t?.externalWallets?.baseAccount?.config?.preference,
					telemetry: !1
				}
			} },
			walletConnect: { enabled: oe },
			solana: {
				connectors: t?.externalWallets?.solana?.connectors,
				chain: t?.externalWallets?.solana?.chain ?? "solana:mainnet"
			},
			disableAllExternalWallets: t?.externalWallets?.disableAllExternalWallets ?? !1
		},
		embeddedWallets: {
			requireUserOwnedRecoveryOnCreate: !A && (e.embedded_wallet_config.require_user_owned_recovery_on_create ?? !1),
			userOwnedRecoveryOptions: A ? ["user-passcode"] : e.embedded_wallet_config.user_owned_recovery_options,
			priceDisplay: t?.embeddedWallets?.priceDisplay ?? {
				primary: "fiat-currency",
				secondary: "native-token"
			},
			ethereum: { createOnLogin: t?.embeddedWallets?.ethereum?.createOnLogin ?? pe },
			solana: { createOnLogin: t?.embeddedWallets?.solana?.createOnLogin ?? j },
			disableAutomaticMigration: t?.embeddedWallets?.disableAutomaticMigration ?? !1,
			mode: e.embedded_wallet_config.mode,
			showWalletUIs: t?.embeddedWallets?.showWalletUIs ?? e.enforce_wallet_uis ?? !0,
			extendedCalldataDecoding: t?.embeddedWallets?.extendedCalldataDecoding ?? !1,
			transactionScanning: {
				enabled: t?.embeddedWallets?.transactionScanning?.enabled ?? !1,
				domain: t?.embeddedWallets?.transactionScanning?.domain ?? r ?? "https://auth.privy.io"
			}
		},
		mfa: {
			enforcementMode: e.mfa_enforcement_mode,
			methods: (e.mfa_methods ?? []).filter(((e) => tn.includes(e))),
			noPromptOnMfaRequired: t?.mfa?.noPromptOnMfaRequired ?? !1
		},
		passkeys: {
			shouldUnlinkOnUnenrollMfa: t?.passkeys?.shouldUnlinkOnUnenrollMfa,
			shouldUnenrollMfaOnUnlink: t?.passkeys?.shouldUnenrollMfaOnUnlink,
			registration: t?.passkeys?.registration
		},
		customAuth: A ? {
			enabled: !0,
			...t.customAuth
		} : void 0,
		loginConfig: {
			telegramAuthConfiguration: M,
			telegramHasHmacCredentials: !!e.telegram_auth,
			telegramSeamlessAuthEnabled: !!e.telegram_seamless_auth_enabled,
			passkeysForSignupEnabled: e.passkeys_for_signup_enabled
		},
		headless: !!t?.headless,
		render: { standalone: t?._render?.standalone ?? q._render.standalone },
		fundingConfig: me,
		fundingMethodConfig: {
			...t?.fundingMethodConfig ?? q.fundingMethodConfig,
			moonpay: {
				...t?.fundingMethodConfig?.moonpay ?? q.fundingMethodConfig.moonpay,
				useSandbox: t?.fundingMethodConfig?.moonpay.useSandbox ?? q.fundingMethodConfig.moonpay.useSandbox
			}
		},
		whatsAppEnabled: !!e.whatsapp_enabled,
		customOAuthRedirectUrl: t?.customOAuthRedirectUrl,
		allowOAuthInEmbeddedBrowsers: t?.allowOAuthInEmbeddedBrowsers ?? !1,
		solanaRpcs: {
			"solana:mainnet": t?.solana?.rpcs?.["solana:mainnet"] ?? null,
			"solana:devnet": t?.solana?.rpcs?.["solana:devnet"] ?? null,
			"solana:testnet": t?.solana?.rpcs?.["solana:testnet"] ?? null
		},
		smartWallets: N?.enabled ? {
			enabled: N.enabled,
			smartWalletVersion: N.smart_wallet_version,
			smartWalletType: N.smart_wallet_type,
			configuredNetworks: N.configured_networks.map(((e) => ({
				chainId: e.chain_id,
				bundlerUrl: e.bundler_url,
				paymasterUrl: e.paymaster_url,
				paymasterContext: Qt(e.paymaster_url, e.paymaster_context)
			})))
		} : { enabled: N?.enabled ?? !1 },
		connectorsDebugLogs: t?.connectorsDebugLogs ?? !1
	};
}
var an = {
	show_wallet_login_first: !0,
	allowlist_config: {
		error_title: null,
		error_detail: null,
		cta_text: null,
		cta_link: null
	},
	wallet_auth: !0,
	email_auth: !0,
	sms_auth: !1,
	google_oauth: !1,
	twitter_oauth: !1,
	discord_oauth: !1,
	github_oauth: !1,
	linkedin_oauth: !1,
	apple_oauth: !1,
	disable_plus_emails: !1,
	terms_and_conditions_url: null,
	privacy_policy_url: null,
	embedded_wallet_config: {
		create_on_login: "off",
		ethereum: { create_on_login: "off" },
		solana: { create_on_login: "off" },
		require_user_owned_recovery_on_create: !1,
		user_owned_recovery_options: ["user-passcode"],
		mode: "user-controlled-server-wallets-only"
	},
	captcha_site_key: "",
	enforce_wallet_uis: !1,
	legacy_wallet_ui_config: !1,
	id: "",
	name: "",
	passkeys_for_signup_enabled: !1,
	whatsapp_enabled: !1
}, Q = /*#__PURE__*/ (0, i.createContext)({
	appConfig: rn(an, void 0, !1),
	isServerConfigLoaded: !1,
	initializationError: null,
	setInitializationError: () => {}
}), on = ({ children: e, client: t, legacyClient: n, clientConfig: r, appClientId: a }) => {
	let [o, s] = (0, i.useState)(null), [c, l] = (0, i.useState)(null), u = (0, i.useMemo)((() => rn(o ?? an, r, !!o, typeof window < "u" ? window.location.origin : void 0, a)), [
		o,
		r,
		a
	]);
	return (0, i.useEffect)((() => {
		if (!o) return;
		let e = function(e) {
			if (!e) return {};
			let { appearance: t, scriptNonce: n, supportedChains: r, defaultChain: i, externalWallets: a, ...o } = e;
			return {
				...o,
				...r ? { supportedChains: r.map(((e) => e.id)) } : void 0,
				...i ? { defaultChain: i.id } : void 0,
				...a ? {
					walletConnect: a.walletConnect ? { enabled: a.walletConnect.enabled } : void 0,
					coinbaseWallet: a.coinbaseWallet,
					solana: { connectors: a.solana?.connectors?.get().map(((e) => e.walletClientType)) }
				} : void 0
			};
		}(r), t = function(e, t = 0) {
			let n = 0xdeadbeef ^ t, r = 0x41c6ce57 ^ t;
			for (let t, i = 0; i < e.length; i++) n = Math.imul(n ^ (t = e.charCodeAt(i)), 0x9e3779b1), r = Math.imul(r ^ t, 0x5f356495);
			return n = Math.imul(n ^ n >>> 16, 0x85ebca6b) ^ Math.imul(r ^ r >>> 13, 0xc2b2ae35), 4294967296 * (2097151 & (r = Math.imul(r ^ r >>> 16, 0x85ebca6b) ^ Math.imul(n ^ n >>> 13, 0xc2b2ae35))) + (n >>> 0);
		}(JSON.stringify(e)).toString(), i = `privy:sent:${o.id}:${t}`;
		localStorage.getItem(i) || (n.createAnalyticsEvent({
			eventName: "sdk_initialize",
			payload: e
		}), localStorage.setItem(i, "t"));
	}), [r, o]), (0, i.useEffect)((() => {
		o || (async () => {
			try {
				await t.initialize();
				let e = t.app.getConfig();
				e.custom_api_url && n.updateApiUrl(e.custom_api_url), s(e);
			} catch (e) {
				let t = e instanceof Error ? e : Error(String(e));
				l(t), console.warn("Error generating app config: ", t);
			}
		})();
	}), []), /*#__PURE__*/ (0, j.jsx)(Q.Provider, {
		value: {
			appConfig: u,
			isServerConfigLoaded: !!o,
			initializationError: c,
			setInitializationError: l
		},
		children: e
	});
}, sn = () => {
	let { appConfig: e } = (0, i.useContext)(Q);
	return e;
}, cn = () => {
	let { isServerConfigLoaded: e } = (0, i.useContext)(Q);
	return e;
}, ln = () => {
	let { initializationError: e, setInitializationError: t } = (0, i.useContext)(Q);
	return {
		initializationError: e,
		setInitializationError: t
	};
};
function un({ src: e, ...t }) {
	/*#__PURE__*/ return (0, j.jsx)("img", {
		src: e,
		...t,
		style: { display: "none" }
	});
}
var dn = /*#__PURE__*/ (0, i.createContext)({
	currentScreen: null,
	lastScreen: null,
	navigate: H,
	navigateBack: H,
	resetNavigation: H,
	setModalData: H,
	onUserCloseViaDialogOrKeybindRef: void 0
}), fn = (e) => {
	let t = sn(), [n, r] = (0, i.useState)(e.initialScreen), a = (0, i.useRef)(null);
	(0, i.useEffect)((() => {
		e.open || (a.current = null);
	}), [e.open]), (0, i.useEffect)((() => {
		a.current = null;
	}), [e.initialScreen]);
	let o = {
		data: e.data,
		setModalData: e.setModalData,
		currentScreen: e.initialScreen,
		lastScreen: n,
		navigate: (t, n = !0) => {
			e.setInitialScreen(t), n && r(e.initialScreen);
		},
		navigateBack: () => {
			e.setInitialScreen(n);
		},
		resetNavigation: () => {
			e.setInitialScreen(null), r(null);
		},
		onUserCloseViaDialogOrKeybindRef: a
	};
	/*#__PURE__*/ return (0, j.jsxs)(dn.Provider, {
		value: o,
		children: [(typeof t.appearance.logo == "string" || t.appearance.logo?.type === "img") && /*#__PURE__*/ (0, j.jsx)(un, { src: typeof t.appearance.logo == "string" ? t.appearance.logo : t.appearance.logo.props.src }), e.children]
	});
}, pn = () => (0, i.useContext)(dn), mn = /*#__PURE__*/ (0, i.createContext)({
	ready: !1,
	authenticated: !1,
	user: null,
	error: null,
	walletConnectors: null,
	connectWallet: H,
	login: H,
	connectOrCreateWallet: H,
	linkEmail: H,
	linkPhone: H,
	linkFarcaster: H,
	linkWallet: H,
	linkGoogle: H,
	linkTwitter: H,
	linkTwitch: H,
	linkDiscord: H,
	linkGithub: H,
	linkSpotify: H,
	linkInstagram: H,
	linkTelegram: H,
	linkTiktok: H,
	linkLine: H,
	linkLinkedIn: H,
	linkApple: H,
	linkPasskey: H,
	linkOAuth: H,
	logout: H,
	getAccessToken: H,
	promptMfa: H,
	init: H,
	clear: H,
	submit: H,
	cancel: H,
	setWalletPassword: H,
	setWalletRecovery: H,
	isModalOpen: !1,
	mfaMethods: []
}), hn = () => (0, i.useContext)(mn), $ = tt((() => ({
	user: null,
	authenticated: !1,
	hasResolvedInitialUser: !1
}))), gn = () => $.getState().user, _n = (e) => $.setState({ user: e }), vn = (e) => $.setState({ authenticated: e }), yn = (e) => $.setState({ hasResolvedInitialUser: e });
export { Rt as $, Ct as A, ie as At, Gt as B, hn as C, A as Ct, Ot as D, l as Dt, It as E, fe as Et, Pt as F, at as G, U as H, Mt as I, Ht as J, Vt as K, Ft as L, yt as M, te as Mt, fn as N, a as Nt, mt as O, s as Ot, vt as P, Ut as Q, zt as R, St as S, h as St, gn as T, f as Tt, ht as U, Lt as V, cn as W, yn as X, Dt as Y, Bt as Z, pn as _, C as _t, ot as a, Ke as at, Tt as b, u as bt, ut as c, qe as ct, xt as d, D as dt, K as et, mn as f, ue as ft, bt as g, ne as gt, kt as h, le as ht, ln as i, tt as it, $ as j, E as jt, sn as k, pe as kt, ct as l, Je as lt, Nt as m, ce as mt, st as n, Et as nt, pt as o, H as ot, _t as p, k as pt, nt as q, gt as r, vn as rt, on as s, Ye as st, At as t, dt as tt, jt as u, re as ut, lt as v, d as vt, wt as w, c as wt, _n as x, se as xt, nn as y, de as yt, Wt as z };
