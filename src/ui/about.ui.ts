declare const exports: any;
declare const ToolPkg: any;
declare const Tools: any;
declare const Android: any;
declare const Intent: any;

// ====================== 版本号 ======================
const version = "1.4.2";
// ===================================================

const REPO_URL = "https://github.com/serveryyswys/servicecard";

const DEFAULT_POST_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="360" viewBox="0 0 960 360">
  <defs>
    <radialGradient id="centerGlow" cx="50%" cy="50%" r="52%">
      <stop offset="0%" stop-color="#6BA6FF" stop-opacity="0.58"/>
      <stop offset="72%" stop-color="#3B82F6" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#1A73E8" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="960" height="360" fill="#1A73E8"/>
  <rect width="960" height="360" fill="url(#centerGlow)"/>

  <circle cx="816" cy="64" r="112" fill="#FFFFFF" opacity="0.08"/>
  <circle cx="132" cy="304" r="124" fill="#FFFFFF" opacity="0.07"/>
  <circle cx="476" cy="330" r="88" fill="#FFFFFF" opacity="0.05"/>

  <circle cx="432" cy="40" r="7" fill="#FBBC04"/>
  <circle cx="892" cy="298" r="13" fill="#34A853" opacity="0.92"/>
  <circle cx="74" cy="252" r="7" fill="#EA4335" opacity="0.92"/>
  <circle cx="534" cy="326" r="5" fill="#FFFFFF" opacity="0.62"/>

  <g>
    <rect x="84" y="76" width="304" height="212" rx="26" fill="#0B1F3A" opacity="0.16"/>
    <rect x="80" y="68" width="304" height="212" rx="26" fill="#FFFFFF"/>

    <rect x="106" y="94" width="56" height="56" rx="16" fill="#1A73E8"/>
    <path d="M122 122h24M122 134h16" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>

    <rect x="178" y="102" width="142" height="14" rx="7" fill="#174EA6"/>
    <rect x="178" y="128" width="96" height="10" rx="5" fill="#5F6368" opacity="0.56"/>

    <rect x="106" y="172" width="242" height="10" rx="5" fill="#5F6368" opacity="0.28"/>
    <rect x="106" y="190" width="190" height="10" rx="5" fill="#5F6368" opacity="0.18"/>

    <rect x="106" y="214" width="242" height="12" rx="6" fill="#E8F0FE"/>
    <rect x="106" y="214" width="166" height="12" rx="6" fill="#1A73E8"/>

    <rect x="106" y="242" width="72" height="22" rx="11" fill="#E6F4EA"/>
    <circle cx="120" cy="253" r="4" fill="#34A853"/>
    <rect x="130" y="249" width="36" height="8" rx="4" fill="#137333" opacity="0.72"/>

    <rect x="188" y="242" width="72" height="22" rx="11" fill="#FEF7E0"/>
    <circle cx="202" cy="253" r="4" fill="#FBBC04"/>
    <rect x="212" y="249" width="36" height="8" rx="4" fill="#B06000" opacity="0.72"/>

    <rect x="270" y="242" width="78" height="22" rx="11" fill="#E8F0FE"/>
    <circle cx="284" cy="253" r="4" fill="#1A73E8"/>
    <rect x="294" y="249" width="42" height="8" rx="4" fill="#174EA6" opacity="0.72"/>
  </g>

  <g>
    <rect x="396" y="148" width="56" height="56" rx="18" fill="#0B1F3A" opacity="0.18"/>
    <rect x="400" y="144" width="56" height="56" rx="18" fill="#FFFFFF"/>
    <path d="M418 172h20M428 162v20" stroke="#1A73E8" stroke-width="4.5" stroke-linecap="round"/>
  </g>

  <g transform="rotate(-4 558 117)">
    <rect x="456" y="60" width="212" height="126" rx="22" fill="#0B1F3A" opacity="0.14"/>
    <rect x="452" y="54" width="212" height="126" rx="22" fill="#E8F0FE"/>
    <rect x="480" y="86" width="108" height="12" rx="6" fill="#174EA6" opacity="0.86"/>
    <rect x="480" y="110" width="72" height="9" rx="4.5" fill="#5F6368" opacity="0.5"/>
    <circle cx="626" cy="96" r="16" fill="#FBBC04"/>
    <path d="M620 96h12M626 90v12" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
  </g>

  <g transform="rotate(3 732 206)">
    <rect x="592" y="128" width="292" height="176" rx="26" fill="#0B1F3A" opacity="0.2"/>
    <rect x="586" y="118" width="292" height="176" rx="26" fill="#FFFFFF"/>

    <rect x="614" y="146" width="72" height="72" rx="18" fill="#1A73E8"/>
    <path d="M644 172v24l18-12z" fill="#FFFFFF"/>

    <rect x="704" y="154" width="132" height="13" rx="6.5" fill="#174EA6"/>
    <rect x="704" y="178" width="88" height="9" rx="4.5" fill="#5F6368" opacity="0.54"/>
    <rect x="704" y="196" width="62" height="8" rx="4" fill="#5F6368" opacity="0.34"/>

    <path d="M616 264 C642 244 664 272 692 248 C716 228 738 260 762 238 C784 218 812 246 842 226"
          fill="none" stroke="#34A853" stroke-width="4" stroke-linecap="round"/>
    <circle cx="692" cy="248" r="5" fill="#FFFFFF" stroke="#34A853" stroke-width="3"/>
    <circle cx="762" cy="238" r="5" fill="#FFFFFF" stroke="#34A853" stroke-width="3"/>
    <circle cx="842" cy="226" r="5" fill="#FFFFFF" stroke="#34A853" stroke-width="3"/>
  </g>
</svg>`;

function cleanAndPrepareSvg(raw: string): string {
  if (!raw) return "";
  let svg = raw.replace(/^\uFEFF/, "").trim();
  svg = svg.replace(/<\?xml[\s\S]*?\?>/gi, "").replace(/<!DOCTYPE[\s\S]*?>/gi, "").trim();

  if (!/<svg/i.test(svg)) {
    const stripped = svg
      .split(/\r?\n/)
      .map(line => line.replace(/^\s*\d+[:|]\s?/, ""))
      .join("\n");
    if (/<svg/i.test(stripped)) svg = stripped;
  }

  svg = svg.replace(/<svg\b([^>]*)>/i, (_m, attrs) => {
    let a = attrs;
    if (/preserveAspectRatio\s*=/i.test(a)) {
      a = a.replace(/preserveAspectRatio\s*=\s*["'][^"']*["']/i, 'preserveAspectRatio="xMidYMid meet"');
    } else {
      a += ' preserveAspectRatio="xMidYMid meet"';
    }
    if (/\bwidth\s*=/i.test(a)) {
      a = a.replace(/\bwidth\s*=\s*["'][^"']*["']/i, 'width="100%"');
    } else {
      a += ' width="100%"';
    }
    if (/\bheight\s*=/i.test(a)) {
      a = a.replace(/\bheight\s*=\s*["'][^"']*["']/i, 'height="100%"');
    } else {
      a += ' height="100%"';
    }
    return `<svg${a}>`;
  });

  return svg;
}

async function loadPostSvg(): Promise<{ svg: string; source: string }> {
  try {
    if (typeof ToolPkg !== "undefined" && typeof ToolPkg.readResource === "function") {
      const resPath = await ToolPkg.readResource("post");
      if (resPath && typeof Tools !== "undefined" && Tools.Files && typeof Tools.Files.read === "function") {
        let content = "";
        try {
          const r: any = await Tools.Files.read(resPath);
          if (typeof r === "string") content = r;
          else if (r && typeof r.content === "string") content = r.content;
        } catch (_) {
          try {
            const r2: any = await Tools.Files.read({ path: resPath } as any);
            if (typeof r2 === "string") content = r2;
            else if (r2 && typeof r2.content === "string") content = r2.content;
          } catch (_2) {}
        }
        const prepared = cleanAndPrepareSvg(content);
        if (prepared && /<svg/i.test(prepared)) {
          return { svg: prepared, source: "resource:post" };
        }
      }
    }
  } catch (_) {}

  return { svg: cleanAndPrepareSvg(DEFAULT_POST_SVG), source: "builtin" };
}

async function AboutScreen(ctx: any): Promise<any> {
  const c = ctx.MaterialTheme.colorScheme;

  const [bannerH, setBannerH] = ctx.useState("about_banner_h", 176);

  const { svg: postSvg } = await loadPostSvg();

  let logoPath: string | null = null;
  try {
    if (typeof ToolPkg !== "undefined" && typeof ToolPkg.readResource === "function") {
      logoPath = await ToolPkg.readResource("logoico");
    }
  } catch (_) {
    logoPath = null;
  }

  let teamPath: string | null = null;
  try {
    if (typeof ToolPkg !== "undefined" && typeof ToolPkg.readResource === "function") {
      teamPath = await ToolPkg.readResource("xclc");
    }
  } catch (_) {
    teamPath = null;
  }

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #1A73E8;
    pointer-events: none;
    user-select: none;
    -webkit-user-select: none;
  }
  svg {
    width: 100% !important;
    height: 100% !important;
    display: block;
  }
</style>
</head>
<body>${postSvg}</body>
</html>`;

  const hasWebView = ctx.UI && typeof ctx.UI.WebView === "function";

  const fallbackHeader = ctx.UI.Box({
    fillMaxSize: true,
    backgroundBrush: {
      type: "verticalGradient",
      colors: [c.primaryContainer, c.secondaryContainer]
    }
  }, [
    ctx.UI.Box({
      fillMaxSize: true,
      contentAlignment: "center"
    }, [
      ctx.UI.Icon({
        name: "dashboard_customize",
        tint: c.onPrimaryContainer,
        size: 56
      })
    ])
  ]);

  const cover = hasWebView
    ? ctx.UI.WebView({
        key: "about_post_svg_webview",
        modifier: ctx.Modifier.fillMaxSize(),
        width: ctx.Modifier.fillMaxWidth,
        height: bannerH,
        html,
        baseUrl: "https://localhost/",
        javaScriptEnabled: false,
        domStorageEnabled: false,
        supportZoom: false,
        nestedScrollInterop: true,
        transparent: true
      })
    : fallbackHeader;

  const headerBanner = ctx.UI.Box({
    fillMaxWidth: true,
    height: bannerH,
    modifier: ctx.Modifier
      .fillMaxWidth()
      .clip({ cornerRadius: 16 })
      .onGloballyPositioned((e: any) => {
        try {
          const w = Number(e && e.width ? e.width : 0);
          if (w > 0) {
            const target = Math.round(Math.min(240, Math.max(136, w * 0.34)));
            if (Math.abs(target - bannerH) > 6) {
              setBannerH(target);
            }
          }
        } catch (_) {}
      })
  }, [
    cover
  ]);

  // logoico 图标（失败回退 M3 图标）
  const fallbackLogo = ctx.UI.Surface({
    width: 56,
    height: 56,
    shape: { type: "rounded", cornerRadius: 14 },
    containerColor: c.primaryContainer,
    content: ctx.UI.Box({
      fillMaxSize: true,
      contentAlignment: "center"
    }, [
      ctx.UI.Icon({
        name: "dashboard_customize",
        tint: c.onPrimaryContainer,
        size: 30
      })
    ])
  });

  const logoBox = ctx.UI.Box({
    width: 56,
    height: 56,
    modifier: ctx.Modifier
      .width(56)
      .height(56)
      .clip({ cornerRadius: 14 })
  }, [
    logoPath
      ? ctx.UI.Image({
          path: logoPath,
          fillMaxSize: true,
          contentScale: "fit",
          contentDescription: "服务卡片图标"
        })
      : fallbackLogo
  ]);

  // xclc 图标（失败回退 M3 图标）
  const fallbackTeam = ctx.UI.Surface({
    width: 48,
    height: 48,
    shape: { type: "rounded", cornerRadius: 12 },
    containerColor: c.primaryContainer,
    content: ctx.UI.Box({
      fillMaxSize: true,
      contentAlignment: "center"
    }, [
      ctx.UI.Icon({
        name: "groups",
        tint: c.onPrimaryContainer,
        size: 26
      })
    ])
  });

  const teamBox = ctx.UI.Box({
    width: 48,
    height: 48,
    modifier: ctx.Modifier
      .width(48)
      .height(48)
      .clip({ cornerRadius: 12 })
  }, [
    teamPath
      ? ctx.UI.Image({
          path: teamPath,
          fillMaxSize: true,
          contentScale: "fit",
          contentDescription: "辰锤开发组图标"
        })
      : fallbackTeam
  ]);

  // 跨平台打开外部链接
  const openExternalUrl = async (url: string) => {
    try {
      // OP1 / Android 宿主：优先使用 Intent 打开系统浏览器
      if (typeof Android !== "undefined" && typeof Intent !== "undefined" && Android.Intent) {
        try {
          const intent = new Intent(Intent.ACTION_VIEW, Android.Uri.parse(url));
          Android.getCurrentActivity().startActivity(intent);
          return;
        } catch (_) {
          // 继续尝试其他方式
        }
      }
      // 部分宿主可能暴露 ctx.openUrl
      if (ctx && typeof (ctx as any).openUrl === "function") {
        await (ctx as any).openUrl(url);
        return;
      }
      // 降级：提示用户手动打开
      if (ctx && typeof ctx.showToast === "function") {
        await ctx.showToast("请在浏览器中打开：" + url);
      }
    } catch (_) {
      if (ctx && typeof ctx.showToast === "function") {
        await ctx.showToast("无法打开链接，请手动访问：" + url);
      }
    }
  };

  return ctx.UI.Column({
    fillMaxWidth: true,
    spacing: 12,
    padding: 16
  }, [
    // 页面标题
    ctx.UI.Row({
      fillMaxWidth: true,
      verticalAlignment: "center"
    }, [
      ctx.UI.Icon({ name: "info", tint: c.primary, size: 26 }),
      ctx.UI.Text({
        text: "关于服务卡片",
        style: "headlineSmall",
        fontWeight: "bold",
        color: c.onSurface,
        modifier: ctx.Modifier.padding({ start: 8 })
      })
    ]),

    // 头图 + 图标/标题/描述 卡片
    ctx.UI.Card({
      modifier: ctx.Modifier.fillMaxWidth(),
      containerColor: c.surface,
      shape: { type: "rounded", cornerRadius: 20 },
      border: { width: 1, color: c.outlineVariant }
    }, [
      ctx.UI.Column({ fillMaxWidth: true }, [
        ctx.UI.Column({
          fillMaxWidth: true,
          padding: 12
        }, [
          headerBanner
        ]),

        ctx.UI.Row({
          fillMaxWidth: true,
          verticalAlignment: "center",
          padding: { start: 16, end: 16, top: 6, bottom: 16 }
        }, [
          logoBox,
          ctx.UI.Column({
            modifier: ctx.Modifier.weight(1).padding({ start: 14 }),
            verticalArrangement: "center"
          }, [
            ctx.UI.Text({
              text: "服务卡片",
              style: "titleLarge",
              fontWeight: "bold",
              color: c.onSurface
            }),
            ctx.UI.Text({
              text: "全平台兼容的开源的服务卡片，丰富AI的输出内容！",
              style: "bodyMedium",
              color: c.onSurfaceVariant,
              modifier: ctx.Modifier.padding({ top: 4 })
            })
          ])
        ])
      ])
    ]),

    // 版本号 & 开源信息
    ctx.UI.Row({
      fillMaxWidth: true,
      horizontalArrangement: "spaceBetween"
    }, [
      ctx.UI.Column({ modifier: ctx.Modifier.weight(1).padding({ end: 6 }) }, [
        ctx.UI.Card({
          modifier: ctx.Modifier.fillMaxWidth(),
          containerColor: c.surface,
          shape: { type: "rounded", cornerRadius: 16 },
          border: { width: 1, color: c.outlineVariant }
        }, [
          ctx.UI.Row({
            fillMaxWidth: true,
            padding: 16,
            verticalAlignment: "center"
          }, [
            ctx.UI.Surface({
              width: 40,
              height: 40,
              shape: { type: "rounded", cornerRadius: 12 },
              containerColor: c.primaryContainer,
              content: ctx.UI.Box({
                fillMaxSize: true,
                contentAlignment: "center"
              }, [
                ctx.UI.Icon({ name: "tag", tint: c.onSurface, size: 20 })
              ])
            }),
            ctx.UI.Column({
              modifier: ctx.Modifier.weight(1).padding({ start: 12 })
            }, [
              ctx.UI.Text({
                text: "版本",
                style: "labelMedium",
                color: c.onSurfaceVariant
              }),
              ctx.UI.Text({
                text: "v" + version,
                style: "titleSmall",
                fontWeight: "bold",
                color: c.onSurface,
                modifier: ctx.Modifier.padding({ top: 2 })
              })
            ])
          ])
        ])
      ]),
      ctx.UI.Column({ modifier: ctx.Modifier.weight(1).padding({ start: 6 }) }, [
        ctx.UI.Card({
          modifier: ctx.Modifier.fillMaxWidth(),
          containerColor: c.surface,
          shape: { type: "rounded", cornerRadius: 16 },
          border: { width: 1, color: c.outlineVariant }
        }, [
          ctx.UI.Row({
            fillMaxWidth: true,
            padding: 16,
            verticalAlignment: "center"
          }, [
            ctx.UI.Surface({
              width: 40,
              height: 40,
              shape: { type: "rounded", cornerRadius: 12 },
              containerColor: c.tertiaryContainer,
              content: ctx.UI.Box({
                fillMaxSize: true,
                contentAlignment: "center"
              }, [
                ctx.UI.Icon({ name: "code", tint: c.onSurface, size: 20 })
              ])
            }),
            ctx.UI.Column({
              modifier: ctx.Modifier.weight(1).padding({ start: 12 })
            }, [
              ctx.UI.Text({
                text: "开源信息",
                style: "labelMedium",
                color: c.onSurfaceVariant
              }),
              ctx.UI.Text({
                text: "MIT 开源插件",
                style: "titleSmall",
                fontWeight: "bold",
                color: c.onSurface,
                modifier: ctx.Modifier.padding({ top: 2 })
              })
            ])
          ])
        ])
      ])
    ]),

    // 仓库链接
    ctx.UI.Card({
      modifier: ctx.Modifier
        .fillMaxWidth()
        .clickable(() => openExternalUrl(REPO_URL)),
      containerColor: c.primaryContainer,
      shape: { type: "rounded", cornerRadius: 16 }
    }, [
      ctx.UI.Row({
        fillMaxWidth: true,
        padding: 16,
        verticalAlignment: "center"
      }, [
        ctx.UI.Surface({
          width: 40,
          height: 40,
          shape: { type: "rounded", cornerRadius: 12 },
          containerColor: c.onPrimaryContainer.copy({ alpha: 0.12 }),
          content: ctx.UI.Box({
            fillMaxSize: true,
            contentAlignment: "center"
          }, [
            ctx.UI.Icon({
              name: "code",
              tint: c.onPrimaryContainer,
              size: 22
            })
          ])
        }),
        ctx.UI.Column({
          modifier: ctx.Modifier.weight(1).padding({ start: 12 })
        }, [
          ctx.UI.Text({
            text: "GitHub 项目地址",
            style: "titleSmall",
            fontWeight: "bold",
            color: c.onPrimaryContainer
          }),
          ctx.UI.Text({
            text: REPO_URL,
            style: "bodySmall",
            color: c.onPrimaryContainer.copy({ alpha: 0.78 }),
            modifier: ctx.Modifier.padding({ top: 2 })
          })
        ]),
        ctx.UI.Icon({
          name: "open_in_new",
          tint: c.onPrimaryContainer,
          size: 20
        })
      ])
    ]),

    // 开发者卡片
    ctx.UI.Card({
      modifier: ctx.Modifier.fillMaxWidth(),
      containerColor: c.surface,
      shape: { type: "rounded", cornerRadius: 16 },
      border: { width: 1, color: c.outlineVariant }
    }, [
      ctx.UI.Row({
        fillMaxWidth: true,
        padding: 16,
        verticalAlignment: "center"
      }, [
        teamBox,
        ctx.UI.Column({
          modifier: ctx.Modifier.weight(1).padding({ start: 14 })
        }, [
          ctx.UI.Text({
            text: "辰锤开发组",
            style: "titleMedium",
            fontWeight: "bold",
            color: c.onSurface
          }),
          ctx.UI.Text({
            text: "凝聚星辰，共筑未来",
            style: "bodySmall",
            color: c.onSurfaceVariant,
            modifier: ctx.Modifier.padding({ top: 4 })
          })
        ])
      ])
    ])
  ]);
}

exports.AboutScreen = AboutScreen;
exports.default = AboutScreen;