import { i as __toESM } from "../_runtime.mjs";
import { n as OrbitControls, o as require_jsx_runtime, r as Canvas, s as require_react, t as ContactShadows } from "../_libs/@react-three/drei+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/specimen-scene-D4gdjNy4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FINISH = {
	polished: {
		roughness: .07,
		metalAdd: .08,
		transmission: 1
	},
	satin: {
		roughness: .32,
		metalAdd: 0,
		transmission: .65
	},
	matte: {
		roughness: .78,
		metalAdd: -.12,
		transmission: .15
	}
};
function Gem({ color, roughness, metalness, transmission, ior = 1.62, emissive = "#000000" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshPhysicalMaterial", {
		color,
		roughness,
		metalness,
		transmission: Math.min(.35, transmission * .4),
		thickness: .8,
		ior,
		emissive,
		emissiveIntensity: .12,
		clearcoat: .7,
		clearcoatRoughness: .15,
		attenuationColor: color,
		attenuationDistance: 2.4,
		envMapIntensity: 1.1
	});
}
function SpecimenModel({ id, finish }) {
	const f = FINISH[finish];
	const r = f.roughness;
	const t = .82 * f.transmission;
	if (id === "fluorite") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		position: [
			0,
			.55,
			0
		],
		children: [
			[
				0,
				0,
				0,
				.72
			],
			[
				.38,
				.22,
				.12,
				.42
			],
			[
				-.32,
				.18,
				-.16,
				.36
			],
			[
				.12,
				.46,
				-.28,
				.28
			]
		].map(([x, y, z, s], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				x,
				y,
				z
			],
			rotation: [
				.2 * i,
				.4 * i,
				.1
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				s,
				s,
				s
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
				color: "#3d6fd6",
				roughness: r,
				metalness: .05,
				transmission: t,
				ior: 1.43
			})]
		}, i))
	});
	if (id === "gold") {
		const metal = Math.min(1, .95 + f.metalAdd);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
			position: [
				0,
				.45,
				0
			],
			children: [
				[
					0,
					.2,
					0,
					.55
				],
				[
					.28,
					.05,
					.18,
					.32
				],
				[
					-.22,
					.12,
					-.2,
					.28
				],
				[
					.08,
					.42,
					-.12,
					.22
				],
				[
					-.3,
					-.05,
					.16,
					.2
				]
			].map(([x, y, z, s], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					x,
					y,
					z
				],
				rotation: [
					.3 * i,
					.7 * i,
					.2
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("octahedronGeometry", { args: [s, 0] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#e8cc7a",
					metalness: metal,
					roughness: Math.max(.16, r - .05)
				})]
			}, i))
		});
	}
	if (id === "emerald") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			.35,
			0
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				0,
				0
			],
			rotation: [
				.08,
				.4,
				0
			],
			receiveShadow: true,
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				1.35,
				.42,
				.95
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#e8e4da",
				roughness: .82,
				metalness: .02
			})]
		}), [
			[
				-.22,
				.55,
				.08,
				.18,
				.9
			],
			[
				.2,
				.62,
				-.1,
				.14,
				1.05
			],
			[
				.02,
				.48,
				.22,
				.11,
				.7
			]
		].map(([x, y, z, rad, h], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				x,
				y,
				z
			],
			rotation: [
				.05 * i,
				.3 * i,
				.04
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				rad * .85,
				rad,
				h,
				6
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
				color: "#1f8a4d",
				roughness: r,
				metalness: .04,
				transmission: t,
				ior: 1.58
			})]
		}, i))]
	});
	if (id === "rhodochrosite") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			.15,
			0
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.85,
				0
			],
			rotation: [
				.04,
				0,
				.03
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.12,
				.42,
				1.7,
				8
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
				color: "#c43b4a",
				roughness: r,
				metalness: .08,
				transmission: t * .45,
				ior: 1.6,
				emissive: "#4a1018"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.2,
				0
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.38,
				.5,
				.22,
				8
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#8a2a34",
				roughness: .55
			})]
		})]
	});
	if (id === "tanzanite") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			.7,
			0
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			rotation: [
				.12,
				.35,
				.08
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.28,
				.42,
				1.55,
				6
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
				color: "#4b3cb8",
				roughness: r,
				metalness: .06,
				transmission: t,
				ior: 1.69,
				emissive: "#1a1450"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.82,
				0
			],
			rotation: [
				.12,
				.35,
				.08
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("coneGeometry", { args: [
				.28,
				.28,
				6
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
				color: "#6a58d4",
				roughness: r,
				metalness: .06,
				transmission: t,
				ior: 1.69
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			.55,
			0
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				rotation: [
					.08,
					.2,
					.04
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.22,
					.3,
					.95,
					6
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
					color: "#2f8a5a",
					roughness: r,
					metalness: .05,
					transmission: t,
					ior: 1.64
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					-.72,
					0
				],
				rotation: [
					.08,
					.2,
					.04
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.3,
					.26,
					.55,
					6
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
					color: "#d46a8a",
					roughness: r,
					metalness: .05,
					transmission: t,
					ior: 1.64
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					.22,
					.1,
					.12
				],
				rotation: [
					.3,
					-.4,
					.2
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.1,
					.13,
					.7,
					6
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
					color: "#3a9a66",
					roughness: r,
					metalness: .05,
					transmission: t,
					ior: 1.64
				})]
			})
		]
	});
}
var CAM = [
	0,
	1.35,
	4.6
];
function SpecimenScene({ specimenId, autoRotate }) {
	const reduceRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
		className: "touch-none",
		style: {
			width: "100%",
			height: "100%",
			display: "block"
		},
		shadows: true,
		dpr: [1, 2],
		camera: {
			position: CAM,
			fov: 38,
			near: .1,
			far: 40
		},
		gl: {
			antialias: true,
			alpha: false
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
			attach: "background",
			args: ["#080808"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
			fallback: null,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: .22 }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
					"#f3efe6",
					"#101011",
					.4
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
					position: [
						3.2,
						4.4,
						2.4
					],
					intensity: 1.45,
					castShadow: true,
					"shadow-mapSize": [1024, 1024]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
					position: [
						-3.4,
						1.6,
						-1.8
					],
					intensity: .55,
					color: "#c9c0ab"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
					position: [
						.4,
						2.8,
						1.2
					],
					intensity: 1.1,
					color: "#f3efe6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecimenModel, {
					id: specimenId,
					finish: "polished"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					rotation: [
						-Math.PI / 2,
						0,
						0
					],
					receiveShadow: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [2.4, 48] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
						color: "#101011",
						roughness: .92,
						metalness: .04
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactShadows, {
					position: [
						0,
						.01,
						0
					],
					opacity: .5,
					scale: 6,
					blur: 2.2,
					far: 3
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitControls, {
					makeDefault: true,
					enableDamping: true,
					dampingFactor: .08,
					autoRotate: autoRotate && !reduceRef.current,
					autoRotateSpeed: .4,
					enablePan: false,
					minDistance: 2.2,
					maxDistance: 8,
					minPolarAngle: .35,
					maxPolarAngle: 1.45,
					target: [
						0,
						.45,
						0
					]
				})
			]
		})]
	});
}
//#endregion
export { SpecimenScene };
