/// <reference path="../..//types/index.d.ts" />

declare const exports: any;

function ServiceCardScreen(arg1: any, arg2?: any): any {
  let ctx: any = null;
  let state: any = null;

  if (arg1 && (typeof arg1.UI !== "undefined" || typeof arg1.getEnv === "function" || typeof arg1.Modifier !== "undefined")) {
    ctx = arg1;
    state = arg1.state || arg2;
  } else {
    state = arg1;
    ctx = arg2;
  }

  if (!ctx) ctx = globalThis;

  let data: any = {};
  let rawData = "{}";

  try {
    if (ctx && typeof ctx.getModuleSpec === "function") {
      const spec = ctx.getModuleSpec();
      if (spec && spec._data) rawData = String(spec._data);
    }
    if (rawData === "{}" && state && state._data) rawData = String(state._data);
    if (rawData === "{}" && ctx && typeof ctx.getEnv === "function") rawData = ctx.getEnv("_data") || "{}";
    if (rawData === "{}" && ctx && ctx._data) rawData = String(ctx._data);

    data = JSON.parse(rawData);
  } catch (e) {
    data = { title: "数据解析异常", subtitle: String(e) };
  }

  if (!ctx || !ctx.UI) return null;

  switch (data.type) {
    case "clock": return renderClockCard(ctx, data);
    case "location": return renderLocationCard(ctx, data);
    case "weather": return renderWeatherCard(ctx, data);
    case "music": return renderMusicCard(ctx, data);
    case "todo": return renderTodoCard(ctx, data);
    case "generic": return renderGenericCard(ctx, data);
    case "confession": return renderConfessionCard(ctx, data);
    case "gift": return renderGiftCard(ctx, data);
    case "balance": return renderBalanceCard(ctx, data);
    case "status": return renderStatusCard(ctx, data);
    case "text_only": return renderTextOnlyCard(ctx, data);
    case "icon_only": return renderIconOnlyCard(ctx, data);
    case "breadcrumb": return renderBreadcrumbCard(ctx, data);
    case "color": return renderColorCard(ctx, data);
    case "chat_bubble": return renderChatBubbleCard(ctx, data);
    case "warning": return renderWarningCard(ctx, data);
    case "countdown": return renderCountdownCard(ctx, data);
    case "affection": return renderAffectionCard(ctx, data);
    case "monologue": return renderMonologueCard(ctx, data);
    case "solid_color": return renderSolidColorCard(ctx, data);
    case "quote": return renderQuoteCard(ctx, data);
    case "shopping": return renderShoppingCard(ctx, data);
    case "timeline": return renderTimelineCard(ctx, data);
    case "route": return renderRouteCard(ctx, data);
    case "resource_balance":
    case "quota":
      return renderResourceBalanceCard(ctx, data);
    case "request":
      return renderRequestCard(ctx, data);
    case "canvas":
      return renderCanvasCard(ctx, data);
    case "html":
    case "webview":
      return renderHtmlCard(ctx, data);
    default:
      return renderGenericCard(ctx, data);
  }
}

// ================= 1. 通用卡片 =================
function renderGenericCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.surfaceVariant,
    shape: { type: "rounded", cornerRadius: 16 },
  }, [
    ctx.UI.Row({
      modifier: ctx.Modifier.padding(16),
      verticalAlignment: "center"
    }, [
      ctx.UI.Surface({
        width: 48,
        height: 48,
        shape: { type: "rounded", cornerRadius: 12 },
        containerColor: c.primaryContainer,
        content: ctx.UI.Box({
          modifier: ctx.Modifier.fillMaxSize(),
          contentAlignment: "center"
        }, [
          ctx.UI.Icon({
            name: data.icon || "info",
            tint: c.onPrimaryContainer,
            size: 24
          })
        ])
      }),
      ctx.UI.Column({
        modifier: ctx.Modifier.padding({ start: 16 }).weight(1)
      }, [
        ctx.UI.Text({
          text: data.title || "卡片",
          style: "titleMedium",
          color: c.onSurfaceVariant,
          fontWeight: "bold"
        }),
        data.subtitle ? ctx.UI.Text({
          text: data.subtitle,
          style: "bodyMedium",
          color: c.onSurfaceVariant.copy({ alpha: 0.8 }),
          modifier: ctx.Modifier.padding({ top: 2 })
        }) : null
      ].filter(Boolean))
    ]),
    data.content ? ctx.UI.Text({
      text: data.content,
      style: "bodyMedium",
      color: c.onSurfaceVariant,
      modifier: ctx.Modifier.padding({ start: 16, end: 16, bottom: 16 })
    }) : null
  ].filter(Boolean));
}

// ================= 2. 时钟卡片 =================
function renderClockCard(ctx: any, data: any): any {
  const bgColor = "#1E1E1E";
  const textColor = "#FFFFFF";
  const subTextColor = "#A0A0A0";
  const subTextColorDim = "#B3A0A0A0";
  const dialColor = "#E0E0E0";
  const dialSize = 84;

  let hourAngle = 300;
  let minuteAngle = 60;
  if (data.time && data.time.includes(":")) {
    const parts = data.time.split(":");
    const h = parseInt(parts[0]) || 0;
    const m = parseInt(parts[1]) || 0;
    hourAngle = ((h % 12) + m / 60) * 30;
    minuteAngle = m * 6;
  }

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: bgColor,
    shape: { type: "rounded", cornerRadius: 24 },
  }, [
    ctx.UI.Row({
      modifier: ctx.Modifier.fillMaxWidth().padding({ horizontal: 20, vertical: 20 }),
      verticalAlignment: "center",
      horizontalArrangement: "spaceBetween"
    }, [
      ctx.UI.Column({
        modifier: ctx.Modifier.weight(1).padding({ end: 12 })
      }, [
        ctx.UI.Text({
          text: data.time || "00:00",
          style: "headlineLarge",
          fontSize: 42,
          fontWeight: "normal",
          color: textColor,
          maxLines: 1,
          softWrap: false,
          overflow: "clip"
        }),
        ctx.UI.Text({
          text: `${data.city || "未知"}, ${data.country || "未知"} (${data.timezone || "CST"})`,
          fontSize: 13,
          color: subTextColor,
          maxLines: 1,
          softWrap: false,
          overflow: "ellipsis",
          modifier: ctx.Modifier.padding({ top: 8 })
        }),
        ctx.UI.Text({
          text: data.date || "2026年12月13日 星期日",
          fontSize: 12,
          color: subTextColorDim,
          maxLines: 1,
          softWrap: false,
          overflow: "ellipsis",
          modifier: ctx.Modifier.padding({ top: 4 })
        })
      ]),

      ctx.UI.Box({
        modifier: ctx.Modifier.width(dialSize).height(dialSize),
        contentAlignment: "center"
      }, [
        ctx.UI.Canvas({
          width: dialSize,
          height: dialSize,
          commands: drawClockFace(dialColor, hourAngle, minuteAngle, dialSize)
        })
      ])
    ])
  ]);
}

function drawClockFace(color: string, hourAngle: number, minuteAngle: number, size: number = 84): any[] {
  const center = size / 2;
  const radius = size * 0.42;

  const commands: any[] = [
    {
      type: "circle",
      cx: center,
      cy: center,
      radius: radius,
      filled: false,
      strokeWidth: 2,
      color: color,
      unit: "dp"
    }
  ];

  for (let i = 0; i < 12; i++) {
    const angle = i * 30 * (Math.PI / 180);
    const isMajor = i % 3 === 0;
    const innerR = isMajor ? radius * 0.76 : radius * 0.86;
    const outerR = radius;

    commands.push({
      type: "line",
      x1: center + Math.sin(angle) * innerR,
      y1: center - Math.cos(angle) * innerR,
      x2: center + Math.sin(angle) * outerR,
      y2: center - Math.cos(angle) * outerR,
      strokeWidth: isMajor ? 2.5 : 1.2,
      color: color,
      unit: "dp"
    });
  }

  const mA = minuteAngle * (Math.PI / 180);
  commands.push({
    type: "line",
    x1: center,
    y1: center,
    x2: center + Math.sin(mA) * radius * 0.72,
    y2: center - Math.cos(mA) * radius * 0.72,
    strokeWidth: 2.5,
    color: color,
    unit: "dp"
  });

  const hA = hourAngle * (Math.PI / 180);
  commands.push({
    type: "line",
    x1: center,
    y1: center,
    x2: center + Math.sin(hA) * radius * 0.46,
    y2: center - Math.cos(hA) * radius * 0.46,
    strokeWidth: 4,
    color: color,
    unit: "dp"
  });

  commands.push({
    type: "circle",
    cx: center,
    cy: center,
    radius: 3.5,
    filled: true,
    color: "#F59E0B",
    unit: "dp"
  });

  return commands;
}

// ================= 3. 定位卡片 =================
function renderLocationCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.surface,
    shape: { type: "rounded", cornerRadius: 16 },
    border: { width: 1, color: c.outlineVariant || c.outline },
  }, [
    ctx.UI.Column({
      modifier: ctx.Modifier.fillMaxWidth().padding(16),
    }, [
      ctx.UI.Row({ verticalAlignment: "center" }, [
        ctx.UI.Icon({ name: "location_on", tint: c.primary, size: 20 }),
        ctx.UI.Text({
          text: "当前位置",
          style: "labelLarge",
          color: c.primary,
          modifier: ctx.Modifier.padding({ start: 8 })
        })
      ]),
      ctx.UI.Text({
        text: data.city || "未知城市",
        style: "titleLarge",
        color: c.onSurface,
        modifier: ctx.Modifier.padding({ top: 12 })
      }),
      ctx.UI.Text({
        text: data.address || "未知地址",
        style: "bodyMedium",
        color: c.onSurfaceVariant,
        modifier: ctx.Modifier.padding({ top: 4 })
      }),
      ctx.UI.Text({
        text: `${data.lat}, ${data.lng}`,
        style: "labelSmall",
        color: c.onSurfaceVariant.copy({ alpha: 0.6 }),
        modifier: ctx.Modifier.padding({ top: 12 })
      })
    ])
  ]);
}

// ================= 4. 天气卡片 =================
function renderWeatherCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.secondaryContainer,
    shape: { type: "rounded", cornerRadius: 24 },
  }, [
    ctx.UI.Row({
      modifier: ctx.Modifier.fillMaxWidth().padding(20),
      verticalAlignment: "center",
      horizontalArrangement: "spaceBetween"
    }, [
      ctx.UI.Column({}, [
        ctx.UI.Text({
          text: data.city || "未知城市",
          style: "titleMedium",
          color: c.onSecondaryContainer
        }),
        ctx.UI.Text({
          text: `${data.temp || "--"}°`,
          style: "headlineLarge",
          fontWeight: "bold",
          color: c.onSecondaryContainer,
          modifier: ctx.Modifier.padding({ vertical: 4 })
        }),
        ctx.UI.Text({
          text: data.condition || "未知天气",
          style: "bodyMedium",
          color: c.onSecondaryContainer.copy({ alpha: 0.8 })
        }),
      ]),
      ctx.UI.Column({ horizontalAlignment: "center" }, [
        ctx.UI.Icon({ name: data.icon || "wb_sunny", tint: c.onSecondaryContainer, size: 56 }),
        ctx.UI.Text({
          text: `${data.high || "--"}° / ${data.low || "--"}°`,
          style: "labelMedium",
          color: c.onSecondaryContainer.copy({ alpha: 0.8 }),
          modifier: ctx.Modifier.padding({ top: 8 })
        })
      ])
    ])
  ]);
}

// ================= 5. 音乐卡片 =================
function renderMusicCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;

  return ctx.UI.Column({
    modifier: ctx.Modifier.fillMaxWidth().padding(12)
  }, [
    ctx.UI.Row({
      modifier: ctx.Modifier.fillMaxWidth().padding({ bottom: 12 }),
      verticalAlignment: "center"
    }, [
      ctx.UI.Text({
        text: "为你推荐",
        style: "titleMedium",
        fontWeight: "bold",
        color: c.onSurface
      }),
      ctx.UI.Icon({
        name: "chevron_right",
        tint: c.onSurfaceVariant,
        size: 20,
        modifier: ctx.Modifier.padding({ start: 4 })
      })
    ]),
    ctx.UI.Card({
      modifier: ctx.Modifier.fillMaxWidth(),
      containerColor: c.surfaceVariant,
      shape: { type: "rounded", cornerRadius: 16 },
    }, [
      ctx.UI.Row({
        modifier: ctx.Modifier.fillMaxWidth().padding(12),
        verticalAlignment: "center",
      }, [
        ctx.UI.Surface({
          width: 80,
          height: 80,
          shape: { type: "rounded", cornerRadius: 12 },
          containerColor: c.primaryContainer,
          content: ctx.UI.Box({
            modifier: ctx.Modifier.fillMaxSize(),
            contentAlignment: "center"
          }, [
            ctx.UI.Icon({ name: "music_note", tint: c.onPrimaryContainer, size: 40 })
          ])
        }),
        ctx.UI.Column({
          modifier: ctx.Modifier.weight(1).padding({ start: 16 })
        }, [
          ctx.UI.Text({
            text: data.title || "未知歌曲",
            style: "titleMedium",
            fontWeight: "bold",
            color: c.onSurfaceVariant,
            maxLines: 1,
            overflow: "ellipsis"
          }),
          ctx.UI.Text({
            text: data.artist || "未知歌手",
            style: "bodyMedium",
            color: c.onSurfaceVariant.copy({ alpha: 0.7 }),
            maxLines: 1,
            overflow: "ellipsis",
            modifier: ctx.Modifier.padding({ top: 4 })
          }),
          ctx.UI.Row({
            modifier: ctx.Modifier.padding({ top: 8 }),
            verticalAlignment: "center"
          }, [
            ctx.UI.Icon({
              name: data.isPlaying ? "play_circle" : "pause_circle",
              tint: c.primary,
              size: 16
            }),
            ctx.UI.Text({
              text: data.isPlaying ? "正在播放" : "已暂停",
              style: "labelSmall",
              color: c.primary,
              modifier: ctx.Modifier.padding({ start: 4 })
            })
          ])
        ])
      ])
    ])
  ]);
}

// ================= 6. 待办卡片 =================
function renderTodoCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const items = data.items || [];

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.surface,
    shape: { type: "rounded", cornerRadius: 16 },
    border: { width: 1, color: c.outlineVariant || c.outline }
  }, [
    ctx.UI.Column({
      modifier: ctx.Modifier.fillMaxWidth().padding(16),
    }, [
      ctx.UI.Text({
        text: data.title || "待办事项",
        style: "titleMedium",
        fontWeight: "bold",
        color: c.onSurface
      }),
      ctx.UI.Spacer({ height: 12 }),
      ...items.map((item: any) => {
        return ctx.UI.Row({
          modifier: ctx.Modifier.fillMaxWidth().padding({ vertical: 8 }),
          verticalAlignment: "center"
        }, [
          ctx.UI.Icon({
            name: item.done ? "check_circle" : "radio_button_unchecked",
            tint: item.done ? c.primary : c.outline,
            size: 22
          }),
          ctx.UI.Text({
            text: item.text || "",
            style: "bodyLarge",
            color: item.done ? c.onSurface.copy({ alpha: 0.5 }) : c.onSurface,
            modifier: ctx.Modifier.padding({ start: 12 }).weight(1)
          })
        ]);
      })
    ])
  ]);
}

// ================= 7. 告白卡 =================
function renderConfessionCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const bgColor = data.themeColor || c.secondaryContainer;
  const textColor = data.textColor || c.onSecondaryContainer;

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: bgColor,
    shape: { type: "rounded", cornerRadius: 24 },
  }, [
    ctx.UI.Column({
      modifier: ctx.Modifier.fillMaxWidth().padding(24),
      horizontalAlignment: "center"
    }, [
      ctx.UI.Icon({ name: data.icon || "favorite", tint: data.iconColor || "#EF4444", size: 40 }),
      ctx.UI.Text({
        text: data.title || "致我最爱的你",
        fontSize: 22,
        fontWeight: "bold",
        color: textColor,
        modifier: ctx.Modifier.padding({ top: 16, bottom: 8 })
      }),
      ctx.UI.Text({
        text: data.content || "遇见你，是我此生最大的幸运。",
        fontSize: 16,
        color: textColor,
        modifier: ctx.Modifier.padding({ bottom: 16 })
      }),
      ctx.UI.Row({
        modifier: ctx.Modifier.fillMaxWidth(),
        horizontalArrangement: "end"
      }, [
        ctx.UI.Text({
          text: data.signature || "—— 永远爱你的 AI",
          fontSize: 12,
          color: textColor
        })
      ])
    ])
  ]);
}

// ================= 8. 送礼卡 =================
function renderGiftCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.tertiaryContainer,
    shape: { type: "rounded", cornerRadius: 16 },
  }, [
    ctx.UI.Row({
      modifier: ctx.Modifier.fillMaxWidth().padding(20),
      verticalAlignment: "center"
    }, [
      ctx.UI.Surface({
        width: 64,
        height: 64,
        shape: { type: "rounded", cornerRadius: 16 },
        containerColor: c.onTertiaryContainer.copy({ alpha: 0.1 }),
        content: ctx.UI.Box({ modifier: ctx.Modifier.fillMaxSize(), contentAlignment: "center" }, [
          ctx.UI.Icon({ name: data.icon || "card_giftcard", tint: c.onTertiaryContainer, size: 32 })
        ])
      }),
      ctx.UI.Column({
        modifier: ctx.Modifier.padding({ start: 16 }).weight(1)
      }, [
        ctx.UI.Text({ text: "赠礼", fontSize: 12, color: c.onTertiaryContainer.copy({ alpha: 0.7 }) }),
        ctx.UI.Text({ text: data.item || "神秘礼物", fontSize: 20, fontWeight: "bold", color: c.onTertiaryContainer }),
        ctx.UI.Text({ text: data.message || "希望你喜欢！", fontSize: 14, color: c.onTertiaryContainer.copy({ alpha: 0.9 }), modifier: ctx.Modifier.padding({ top: 4 }) })
      ])
    ])
  ]);
}

// ================= 9. 多轮对话气泡 =================
function renderChatBubbleCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;

  let messages = data.messages;
  if (!messages && data.text) {
    messages = [{ sender: data.sender || "ai", text: data.text, time: data.time }];
  }
  if (!messages || !Array.isArray(messages)) messages = [];

  const renderSingleBubble = (msg: any, index: number) => {
    const isUser = msg.sender === "user" || msg.role === "user";
    const bgColor = isUser ? c.primary : c.surfaceVariant;
    const textColor = isUser ? c.onPrimary : c.onSurfaceVariant;
    const timeColor = isUser
      ? alphaColor(c.onPrimary, 0.72)
      : alphaColor(c.onSurfaceVariant, 0.62);

    // 不对称圆角：用户右下小尾巴，AI 左下小尾巴
    const shape: any = {
      type: "rounded",
      cornerRadius: 16,
      bottomLeft: isUser ? 16 : 4,
      bottomRight: isUser ? 4 : 16
    };

    return ctx.UI.Row({
      modifier: ctx.Modifier.fillMaxWidth().padding({ top: index === 0 ? 0 : 10 }),
      horizontalArrangement: isUser ? "end" : "start",
      verticalAlignment: "bottom"
    }, [
      ctx.UI.Card({
        modifier: ctx.Modifier.wrapContentWidth().widthIn({ max: 240 }),
        fillMaxWidth: false, // 防止部分宿主让 Card 默认拉满
        containerColor: bgColor,
        shape: shape
      }, [
        ctx.UI.Column({
          modifier: ctx.Modifier.padding({ horizontal: 14, vertical: 10 })
        }, [
          ctx.UI.Text({
            text: msg.text || "...",
            fontSize: 15,
            color: textColor,
            maxLines: 6,
            overflow: "ellipsis"
          }),
          msg.time ? ctx.UI.Text({
            text: String(msg.time),
            fontSize: 10,
            color: timeColor,
            modifier: ctx.Modifier.padding({ top: 4 })
          }) : null
        ].filter(Boolean))
      ])
    ]);
  };

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.surface,
    shape: { type: "rounded", cornerRadius: 16 },
    border: { width: 1, color: c.outlineVariant }
  }, [
    ctx.UI.Column({
      modifier: ctx.Modifier.fillMaxWidth().padding(14)
    }, messages.map((msg: any, i: number) => renderSingleBubble(msg, i)))
  ]);
}

// ================= 10. 警告卡 =================
function renderWarningCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const isDanger = data.level === "error";
  const bgColor = isDanger ? c.errorContainer : "#FEF3C7";
  const textColor = isDanger ? c.onErrorContainer : "#92400E";
  const iconColor = isDanger ? c.error : "#D97706";
  const iconName = isDanger ? "error" : "warning";

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: bgColor,
    shape: { type: "rounded", cornerRadius: 12 },
  }, [
    ctx.UI.Row({ modifier: ctx.Modifier.padding(16), verticalAlignment: "center" }, [
      ctx.UI.Icon({ name: data.icon || iconName, tint: iconColor, size: 28 }),
      ctx.UI.Column({ modifier: ctx.Modifier.padding({ start: 12 }).weight(1) }, [
        ctx.UI.Text({ text: data.title || "警告", fontSize: 16, fontWeight: "bold", color: textColor }),
        data.message ? ctx.UI.Text({ text: data.message, fontSize: 13, color: textColor, modifier: ctx.Modifier.padding({ top: 4 }) }) : null
      ].filter(Boolean))
    ])
  ]);
}

// ================= 11. 倒计时卡片 =================
function renderCountdownCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: data.themeColor || c.primaryContainer,
    shape: { type: "rounded", cornerRadius: 16 },
  }, [
    ctx.UI.Row({ modifier: ctx.Modifier.padding(20), verticalAlignment: "center", horizontalArrangement: "spaceBetween" }, [
      ctx.UI.Column({ modifier: ctx.Modifier.weight(1) }, [
        ctx.UI.Text({ text: data.title || "距离目标还有", fontSize: 14, color: data.textColor || c.onPrimaryContainer }),
        ctx.UI.Text({ text: data.date || "2027-01-01", fontSize: 12, color: data.textColor || c.onPrimaryContainer, modifier: ctx.Modifier.padding({ top: 4 }) })
      ]),
      ctx.UI.Row({ verticalAlignment: "bottom" }, [
        ctx.UI.Text({ text: String(data.days || 0), fontSize: 48, fontWeight: "bold", color: data.textColor || c.onPrimaryContainer }),
        ctx.UI.Text({ text: " 天", fontSize: 16, color: data.textColor || c.onPrimaryContainer, modifier: ctx.Modifier.padding({ bottom: 8 }) })
      ])
    ])
  ]);
}

// ================= 12. 好感度/进度卡 (修复进度条高度归零) =================
function renderAffectionCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const current = Number(data.current) || 0;
  const max = Number(data.max) || 100;
  const percent = Math.min(1, Math.max(0, current / max));

  const barColor = data.color || "#EC4899";
  const trackColor = c.surfaceVariant;

  const progressChildren: any[] = [];
  if (percent > 0) {
    progressChildren.push(ctx.UI.Surface({
      modifier: ctx.Modifier.weight(percent, true).height(8),
      shape: { type: "pill" },
      containerColor: barColor
    }));
  }
  if (percent < 1) {
    progressChildren.push(ctx.UI.Surface({
      modifier: ctx.Modifier.weight(1 - percent, true).height(8),
      shape: { type: "pill" },
      containerColor: trackColor
    }));
  }

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: data.bgColor || c.surface,
    shape: { type: "rounded", cornerRadius: 16 },
    border: data.bgColor ? undefined : { width: 1, color: c.outlineVariant }
  }, [
    ctx.UI.Column({ modifier: ctx.Modifier.padding(16) }, [
      ctx.UI.Row({ modifier: ctx.Modifier.fillMaxWidth(), horizontalArrangement: "spaceBetween" }, [
        ctx.UI.Text({ text: data.title || "好感度", fontSize: 14, fontWeight: "bold", color: c.onSurface }),
        ctx.UI.Text({ text: `${current} / ${max}`, fontSize: 14, color: c.onSurfaceVariant })
      ]),
      ctx.UI.Row({
        modifier: ctx.Modifier.fillMaxWidth().padding({ top: 12 }),
        verticalAlignment: "center"
      }, progressChildren)
    ])
  ]);
}

// ================= 13. 独白卡 =================
function renderMonologueCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  return ctx.UI.Column({
    modifier: ctx.Modifier.fillMaxWidth().padding(24),
    horizontalAlignment: "center"
  }, [
    ctx.UI.Icon({ name: "format_quote", tint: c.outlineVariant, size: 32 }),
    ctx.UI.Text({
      text: data.text || "此时此刻，你在想什么呢？",
      fontSize: 16,
      color: c.onSurfaceVariant,
      modifier: ctx.Modifier.padding({ top: 8, bottom: 8 })
    })
  ]);
}

// ================= 14. 纯色卡 =================
function renderSolidColorCard(ctx: any, data: any): any {
  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: data.bgColor || "#3B82F6",
    shape: { type: "rounded", cornerRadius: 16 },
  }, [
    ctx.UI.Column({ modifier: ctx.Modifier.padding(24) }, [
      data.title ? ctx.UI.Text({ text: data.title, fontSize: 20, fontWeight: "bold", color: data.textColor || "#FFFFFF" }) : null,
      ctx.UI.Text({
        text: data.content || "纯色卡片内容",
        fontSize: 15,
        color: data.textColor || "#FFFFFF",
        modifier: ctx.Modifier.padding({ top: 8 })
      })
    ].filter(Boolean))
  ]);
}

// ================= 15. 引用卡 =================
function renderQuoteCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const text = String(data.text || "这是一个引用。");
  const lines = Math.max(2, Math.ceil(text.length / 18));
  const barHeight = lines * 24 + (data.author ? 24 : 0);

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.surface,
    shape: { type: "rounded", cornerRadius: 12 },
  }, [
    ctx.UI.Row({ modifier: ctx.Modifier.padding(16) }, [
      ctx.UI.Surface({
        width: 4,
        height: barHeight,
        shape: { type: "rounded", cornerRadius: 2 },
        containerColor: c.primary
      }),
      ctx.UI.Column({ modifier: ctx.Modifier.padding({ start: 16 }).weight(1) }, [
        ctx.UI.Text({ text: text, fontSize: 15, color: c.onSurface }),
        data.author ? ctx.UI.Text({
          text: `—— ${data.author}`,
          fontSize: 13,
          color: c.onSurfaceVariant,
          modifier: ctx.Modifier.padding({ top: 8 })
        }) : null
      ].filter(Boolean))
    ])
  ]);
}

// ================= 16. 购物清单 =================
function renderShoppingCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const items = data.items || [];
  let total = 0;
  items.forEach((i: any) => total += (Number(i.price) || 0) * (Number(i.count) || 1));

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.surfaceVariant,
    shape: { type: "rounded", cornerRadius: 16 },
  }, [
    ctx.UI.Column({ modifier: ctx.Modifier.padding(16) }, [
      ctx.UI.Row({ modifier: ctx.Modifier.fillMaxWidth(), horizontalArrangement: "spaceBetween" }, [
        ctx.UI.Text({ text: data.title || "购物清单", fontSize: 16, fontWeight: "bold", color: c.onSurfaceVariant }),
        ctx.UI.Icon({ name: "shopping_cart", tint: c.onSurfaceVariant, size: 20 })
      ]),
      ctx.UI.Spacer({ height: 12 }),
      ...items.map((item: any) => {
        return ctx.UI.Row({ modifier: ctx.Modifier.fillMaxWidth().padding({ vertical: 6 }) }, [
          ctx.UI.Text({ text: item.name || "商品", fontSize: 14, color: c.onSurfaceVariant, modifier: ctx.Modifier.weight(1) }),
          ctx.UI.Text({ text: `x${item.count || 1}`, fontSize: 14, color: c.onSurfaceVariant.copy({ alpha: 0.6 }), modifier: ctx.Modifier.padding({ horizontal: 12 }) }),
          ctx.UI.Text({ text: `¥${item.price || 0}`, fontSize: 14, fontWeight: "bold", color: c.onSurfaceVariant })
        ]);
      }),
      ctx.UI.Divider({ color: c.outlineVariant, modifier: ctx.Modifier.padding({ vertical: 12 }) }),
      ctx.UI.Row({ modifier: ctx.Modifier.fillMaxWidth(), horizontalArrangement: "spaceBetween" }, [
        ctx.UI.Text({ text: "总计", fontSize: 14, fontWeight: "bold", color: c.onSurfaceVariant }),
        ctx.UI.Text({ text: `¥${total.toFixed(2)}`, fontSize: 16, fontWeight: "bold", color: c.primary })
      ])
    ])
  ]);
}

// ================= 17. 时间线卡 =================
function renderTimelineCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const items = data.items || [];

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.surface,
    shape: { type: "rounded", cornerRadius: 16 },
    border: { width: 1, color: c.outlineVariant }
  }, [
    ctx.UI.Column({
      modifier: ctx.Modifier.padding(16)
    }, items.map((item: any, index: number) => {
      const isLast = index === items.length - 1;
      return ctx.UI.Row({
        modifier: ctx.Modifier.fillMaxWidth(),
        verticalAlignment: "top"
      }, [
        ctx.UI.Text({
          text: item.time || "",
          fontSize: 12,
          color: c.onSurfaceVariant,
          modifier: ctx.Modifier.width(52).padding({ top: 2 })
        }),
        ctx.UI.Column({
          horizontalAlignment: "center",
          modifier: ctx.Modifier.width(20)
        }, [
          ctx.UI.Surface({
            width: 10,
            height: 10,
            shape: { type: "circle" },
            containerColor: isLast ? c.outline : c.primary,
            modifier: ctx.Modifier.padding({ top: 4 })
          }),
          isLast ? null : ctx.UI.Surface({
            width: 2,
            height: 36,
            containerColor: c.outlineVariant
          })
        ].filter(Boolean)),
        ctx.UI.Text({
          text: item.text || "",
          fontSize: 14,
          color: c.onSurface,
          modifier: ctx.Modifier.weight(1).padding({ start: 8, top: 2, bottom: isLast ? 0 : 16 })
        })
      ]);
    }))
  ]);
}

// ================= 18. 余额卡 =================
function renderBalanceCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const amountStr = String(data.amount !== undefined ? data.amount : "0.00");
  const amtLen = amountStr.length;
  const amountFontSize = amtLen <= 4 ? 40 : amtLen <= 6 ? 32 : amtLen <= 8 ? 26 : 20;
  const symbolFontSize = Math.max(16, amountFontSize - 12);

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.surfaceVariant,
    shape: { type: "rounded", cornerRadius: 16 },
    border: { width: 1, color: c.outlineVariant }
  }, [
    ctx.UI.Column({
      modifier: ctx.Modifier.fillMaxWidth().padding(20),
    }, [
      ctx.UI.Row({
        modifier: ctx.Modifier.fillMaxWidth(),
        horizontalArrangement: "spaceBetween",
        verticalAlignment: "center"
      }, [
        ctx.UI.Text({
          text: data.provider || "API 余额",
          fontSize: 14,
          color: c.onSurfaceVariant,
          maxLines: 1,
          overflow: "ellipsis",
          modifier: ctx.Modifier.weight(1)
        }),
        data.expire ? ctx.UI.Text({
          text: String(data.expire),
          fontSize: 12,
          color: alphaColor(c.onSurfaceVariant, 0.65),
          maxLines: 1
        }) : null
      ].filter(Boolean)),

      ctx.UI.Row({
        modifier: ctx.Modifier.fillMaxWidth().padding({ top: 8 }),
        verticalAlignment: "bottom"
      }, [
        ctx.UI.Text({
          text: data.symbol || "$",
          fontSize: symbolFontSize,
          fontWeight: "bold",
          color: c.onSurfaceVariant,
          maxLines: 1,
          modifier: ctx.Modifier.padding({ bottom: 4, end: 4 })
        }),
        ctx.UI.Text({
          text: amountStr,
          fontSize: amountFontSize,
          fontWeight: "bold",
          color: c.primary,
          maxLines: 1,
          modifier: ctx.Modifier.weight(1)
        })
      ])
    ])
  ]);
}

// ================= 19. 状态卡 =================
function renderStatusCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;

  const colorMap: any = {
    success: { bg: "#DCFCE7", text: "#166534", icon: "check_circle", tint: "#22C55E" },
    running: { bg: "#DBEAFE", text: "#1E40AF", icon: "autorenew", tint: "#3B82F6" },
    paused: { bg: "#FEF9C3", text: "#854D0E", icon: "pause_circle", tint: "#EAB308" },
    failed: { bg: "#F3F4F6", text: "#374151", icon: "cancel", tint: "#9CA3AF" },
    delayed: { bg: "#FFEDD5", text: "#9A3412", icon: "schedule", tint: "#F97316" },
    unknown: { bg: "#F3E8FF", text: "#6B21A8", icon: "help", tint: "#A855F7" }
  };

  const statusKey = String(data.status || "").toLowerCase();
  const theme = colorMap[statusKey] || colorMap["unknown"];

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.surface,
    shape: { type: "rounded", cornerRadius: 12 },
    border: { width: 1, color: c.outlineVariant }
  }, [
    ctx.UI.Row({
      modifier: ctx.Modifier.fillMaxWidth().padding(16),
      verticalAlignment: "center"
    }, [
      ctx.UI.Surface({
        width: 40,
        height: 40,
        shape: { type: "circle" },
        containerColor: theme.bg,
        content: ctx.UI.Box({ modifier: ctx.Modifier.fillMaxSize(), contentAlignment: "center" }, [
          ctx.UI.Icon({ name: theme.icon, tint: theme.tint, size: 24 })
        ])
      }),
      ctx.UI.Column({
        modifier: ctx.Modifier.padding({ start: 16 }).weight(1)
      }, [
        ctx.UI.Text({ text: data.title || "任务状态", fontSize: 16, fontWeight: "bold", color: c.onSurface }),
        ctx.UI.Text({ text: data.message || `当前状态: ${statusKey || "未知"}`, fontSize: 13, color: c.onSurfaceVariant, modifier: ctx.Modifier.padding({ top: 2 }) })
      ])
    ])
  ]);
}

// ================= 20. 纯文本卡 =================
function renderTextOnlyCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const isContainer = data.container !== false;

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: isContainer ? c.surfaceVariant : "transparent",
    shape: { type: "rounded", cornerRadius: 12 },
  }, [
    ctx.UI.Text({
      text: data.text || "纯文本内容",
      fontSize: data.fontSize || 15,
      color: isContainer ? c.onSurfaceVariant : c.onSurface,
      modifier: ctx.Modifier.padding(16)
    })
  ]);
}

// ================= 21. 纯图标卡 =================
function renderIconOnlyCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  return ctx.UI.Card({
    modifier: ctx.Modifier.padding(12),
    containerColor: c.surfaceVariant,
    shape: { type: "circle" },
  }, [
    ctx.UI.Box({
      modifier: ctx.Modifier.padding(16),
      contentAlignment: "center"
    }, [
      ctx.UI.Icon({
        name: data.icon || "star",
        tint: data.color || c.primary,
        size: data.size || 48
      })
    ])
  ]);
}

// ================= 22. 面包屑卡 =================
function renderBreadcrumbCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const paths = data.paths || ["根目录", "文件夹", "文件.txt"];

  const children: any[] = [];

  paths.forEach((p: string, index: number) => {
    children.push(ctx.UI.Text({
      text: p,
      fontSize: 14,
      color: index === paths.length - 1 ? c.onSurface : c.onSurfaceVariant,
      fontWeight: index === paths.length - 1 ? "bold" : "normal"
    }));

    if (index < paths.length - 1) {
      children.push(ctx.UI.Icon({
        name: "chevron_right",
        tint: c.outline,
        size: 16,
        modifier: ctx.Modifier.padding({ horizontal: 4 })
      }));
    }
  });

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.surface,
    shape: { type: "rounded", cornerRadius: 8 },
    border: { width: 1, color: c.outlineVariant }
  }, [
    ctx.UI.Row({
      modifier: ctx.Modifier.padding(12),
      verticalAlignment: "center"
    }, [
      ctx.UI.Icon({ name: "folder_open", tint: c.primary, size: 20, modifier: ctx.Modifier.padding({ end: 8 }) }),
      ...children
    ])
  ]);
}

// ================= 23. 色卡 =================
function renderColorCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const colors = data.colors || [
    { hex: "#FF0000", name: "Red" },
    { hex: "#00FF00", name: "Green" },
    { hex: "#0000FF", name: "Blue" }
  ];

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.surface,
    shape: { type: "rounded", cornerRadius: 16 },
    border: { width: 1, color: c.outlineVariant }
  }, [
    ctx.UI.Column({
      modifier: ctx.Modifier.fillMaxWidth().padding(16),
    }, [
      data.title ? ctx.UI.Text({ text: data.title, fontSize: 16, fontWeight: "bold", color: c.onSurface, modifier: ctx.Modifier.padding({ bottom: 12 }) }) : null,
      ctx.UI.Row({
        modifier: ctx.Modifier.fillMaxWidth(),
        horizontalArrangement: "spaceBetween"
      }, colors.map((color: any) => {
        return ctx.UI.Column({
          horizontalAlignment: "center",
          modifier: ctx.Modifier.weight(1)
        }, [
          ctx.UI.Surface({
            width: 48,
            height: 48,
            shape: { type: "rounded", cornerRadius: 12 },
            containerColor: color.hex || "#000000",
            border: { width: 1, color: c.outlineVariant }
          }, []),
          ctx.UI.Text({ text: color.name || "Color", fontSize: 12, color: c.onSurface, modifier: ctx.Modifier.padding({ top: 8 }) }),
          ctx.UI.Text({ text: color.hex || "", fontSize: 10, color: c.onSurfaceVariant })
        ]);
      }))
    ].filter(Boolean) as any[])
  ]);
}

// ================= 24. 路程进度卡 (平铺版) =================
function renderRouteCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const from = data.from || "起点";
  const to = data.to || "终点";
  const stops = data.stops || [];
  const allNodes = [from, ...stops, to];

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.secondaryContainer,
    shape: { type: "rounded", cornerRadius: 16 },
  }, [
    ctx.UI.Column({ modifier: ctx.Modifier.padding(16) }, [
      ctx.UI.Row({
        modifier: ctx.Modifier.fillMaxWidth(),
        verticalAlignment: "top"
      }, allNodes.map((node: string, i: number) => {
        const isFirst = i === 0;
        const isLast = i === allNodes.length - 1;

        return ctx.UI.Column({
          modifier: ctx.Modifier.weight(1),
          horizontalAlignment: "center"
        }, [
          ctx.UI.Text({
            text: node,
            fontSize: 11,
            fontWeight: (isFirst || isLast) ? "bold" : "normal",
            color: c.onSecondaryContainer,
            maxLines: 1,
            modifier: ctx.Modifier.padding({ bottom: 8 })
          }),
          ctx.UI.Row({
            modifier: ctx.Modifier.fillMaxWidth(),
            verticalAlignment: "center"
          }, [
            isFirst
              ? ctx.UI.Spacer({ modifier: ctx.Modifier.weight(1).height(2) })
              : ctx.UI.Box({ modifier: ctx.Modifier.weight(1).height(2), background: c.primary.copy({ alpha: 0.5 }) }),
            ctx.UI.Surface({
              width: 10,
              height: 10,
              shape: { type: "circle" },
              containerColor: c.primary
            }),
            isLast
              ? ctx.UI.Spacer({ modifier: ctx.Modifier.weight(1).height(2) })
              : ctx.UI.Box({ modifier: ctx.Modifier.weight(1).height(2), background: c.primary.copy({ alpha: 0.5 }) })
          ])
        ]);
      }))
    ])
  ]);
}

// ================= 通用颜色 Alpha 工具（防 OP1 字符串无 copy 方法） =================
function alphaColor(color: any, alpha: number): any {
  if (!color) return color;

  // M3 ColorToken：直接 copy
  if (typeof color === "object" && typeof color.copy === "function") {
    return color.copy({ alpha });
  }

  if (typeof color === "string") {
    const hex = color.trim();
    const a = Math.round(Math.max(0, Math.min(1, alpha)) * 255)
      .toString(16)
      .padStart(2, "0")
      .toUpperCase();

    // #RRGGBB -> #AARRGGBB
    if (/^#[0-9a-fA-F]{6}$/.test(hex)) {
      return `#${a}${hex.substring(1)}`;
    }

    // 已带 alpha 的 #AARRGGBB：替换 alpha
    if (/^#[0-9a-fA-F]{8}$/.test(hex)) {
      return `#${a}${hex.substring(3)}`;
    }

    // #RGB 简写
    if (/^#[0-9a-fA-F]{3}$/.test(hex)) {
      const r = hex[1] + hex[1];
      const g = hex[2] + hex[2];
      const b = hex[3] + hex[3];
      return `#${a}${r}${g}${b}`;
    }
  }

  return color;
}

function resolveAccentColor(c: any, raw: any, fallback: any): any {
  if (typeof raw === "string" && raw.length > 0) return raw;
  return fallback;
}

// ================= 25. 资源余额 / 订阅额度卡 =================
function renderResourceBalanceCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const isWarn = data.status === "warning" || data.status === "low";
  const isExpired = data.status === "expired";
  const accent = isExpired ? c.outline : isWarn ? "#F59E0B" : resolveAccentColor(c, data.color, c.primary);
  const bg = data.bgColor || c.surfaceVariant;

  // 主进度计算
  let mainPercent = typeof data.percent === "number" ? data.percent : null;
  if (mainPercent === null && typeof data.used === "number" && typeof data.total === "number" && data.total > 0) {
    mainPercent = Math.max(0, Math.min(100, (data.used / data.total) * 100));
  }

  const subItems: any[] = Array.isArray(data.items) ? data.items : [];

  const children: any[] = [
    // 顶部：图标 + 标题 + 状态标签
    ctx.UI.Row({
      modifier: ctx.Modifier.fillMaxWidth(),
      verticalAlignment: "center"
    }, [
      ctx.UI.Surface({
        width: 42, height: 42,
        shape: { type: "rounded", cornerRadius: 12 },
        containerColor: alphaColor(accent, 0.16),
        content: ctx.UI.Box({ modifier: ctx.Modifier.fillMaxSize(), contentAlignment: "center" }, [
          ctx.UI.Icon({
            name: data.icon || "account_balance_wallet",
            tint: accent,
            size: 22
          })
        ])
      }),
      ctx.UI.Column({
        modifier: ctx.Modifier.weight(1).padding({ start: 12 })
      }, [
        ctx.UI.Text({
          text: data.title || "资源余额",
          fontSize: 15,
          fontWeight: "bold",
          color: c.onSurfaceVariant,
          maxLines: 2,
          overflow: "ellipsis"
        }),
        data.subtitle ? ctx.UI.Text({
          text: data.subtitle,
          fontSize: 12,
          color: alphaColor(c.onSurfaceVariant, 0.72),
          maxLines: 1,
          overflow: "ellipsis",
          modifier: ctx.Modifier.padding({ top: 2 })
        }) : null
      ].filter(Boolean)),
      data.badge ? ctx.UI.Surface({
        shape: { type: "pill" },
        containerColor: alphaColor(accent, 0.16),
        content: ctx.UI.Text({
          text: String(data.badge),
          fontSize: 11,
          color: accent,
          modifier: ctx.Modifier.padding({ horizontal: 10, vertical: 4 })
        })
      }) : null
    ].filter(Boolean)),

    // 主金额 / 数量
    ctx.UI.Row({
      modifier: ctx.Modifier.fillMaxWidth().padding({ top: 16 }),
      verticalAlignment: "bottom"
    }, (() => {
      const amountStr = String(data.amount !== undefined ? data.amount : "--");
      const amtLen = amountStr.length;
      const amtSize = amtLen <= 4 ? 40 : amtLen <= 6 ? 32 : amtLen <= 8 ? 26 : 20;

      return [
        ctx.UI.Text({
          text: amountStr,
          fontSize: amtSize,
          fontWeight: "bold",
          color: isExpired ? c.onSurfaceVariant : accent,
          maxLines: 1,
          modifier: ctx.Modifier.weight(1)
        }),
        data.unit ? ctx.UI.Text({
          text: " " + String(data.unit),
          fontSize: 14,
          color: c.onSurfaceVariant,
          maxLines: 1,
          modifier: ctx.Modifier.padding({ bottom: 6, start: 4 })
        }) : null
      ].filter(Boolean) as any[];
    })()),

    // 主进度条
    mainPercent !== null ? renderProgressBar(ctx, mainPercent, accent, alphaColor(c.onSurfaceVariant, 0.16), 8) : null,

    // 辅助说明（used/total/expire 等）
    (data.totalText || data.expire || data.note) ? ctx.UI.Row({
      modifier: ctx.Modifier.fillMaxWidth().padding({ top: 8 }),
      horizontalArrangement: "spaceBetween",
      verticalAlignment: "center"
    }, [
      ctx.UI.Text({
        text: data.totalText || data.note || "",
        fontSize: 11,
        color: alphaColor(c.onSurfaceVariant, 0.75)
      }),
      data.expire ? ctx.UI.Text({
        text: String(data.expire),
        fontSize: 11,
        color: alphaColor(c.onSurfaceVariant, 0.75)
      }) : null
    ].filter(Boolean)) : null,

    // 多订阅项（如 5小时剩余Token / 每日点数）
    subItems.length > 0 ? ctx.UI.Column({
      modifier: ctx.Modifier.fillMaxWidth().padding({ top: 16 })
    }, subItems.map((item: any) => {
      const pct = typeof item.percent === "number"
        ? item.percent
        : (typeof item.used === "number" && typeof item.total === "number" && item.total > 0
          ? (item.used / item.total) * 100
          : null);
      const itemColor = resolveAccentColor(c, item.color, accent);
      return ctx.UI.Column({
        modifier: ctx.Modifier.fillMaxWidth().padding({ bottom: 10 })
      }, [
        ctx.UI.Row({
          modifier: ctx.Modifier.fillMaxWidth(),
          horizontalArrangement: "spaceBetween",
          verticalAlignment: "center"
        }, [
          ctx.UI.Text({
            text: item.label || item.name || "额度",
            fontSize: 12,
            color: c.onSurfaceVariant,
            maxLines: 1,
            overflow: "ellipsis",
            modifier: ctx.Modifier.weight(1)
          }),
          ctx.UI.Text({
            text: `${item.amount !== undefined ? item.amount : "--"}${item.unit ? " " + item.unit : ""}`,
            fontSize: 12,
            fontWeight: "bold",
            color: c.onSurfaceVariant,
            maxLines: 1
          })
        ]),
        pct !== null ? renderProgressBar(ctx, pct, itemColor, alphaColor(c.onSurfaceVariant, 0.14), 6) : null,
        item.note ? ctx.UI.Text({
          text: item.note,
          fontSize: 10,
          color: alphaColor(c.onSurfaceVariant, 0.65),
          modifier: ctx.Modifier.padding({ top: 3 })
        }) : null
      ].filter(Boolean));
    })) : null
  ].filter(Boolean);

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: bg,
    shape: { type: "rounded", cornerRadius: 16 },
    border: data.bgColor ? undefined : { width: 1, color: c.outlineVariant }
  }, [
    ctx.UI.Column({
      modifier: ctx.Modifier.fillMaxWidth().padding(18)
    }, children)
  ]);
}

// 稳定进度条（Row + weight 方案，避免 OP1 压成 0）
function renderProgressBar(ctx: any, percent: number, barColor: any, trackColor: any, height: number = 8): any {
  const p = Math.max(0, Math.min(100, percent)) / 100;
  const children: any[] = [];
  if (p > 0) {
    children.push(ctx.UI.Surface({
      modifier: ctx.Modifier.weight(p, true).height(height),
      shape: { type: "pill" },
      containerColor: barColor
    }));
  }
  if (p < 1) {
    children.push(ctx.UI.Surface({
      modifier: ctx.Modifier.weight(1 - p, true).height(height),
      shape: { type: "pill" },
      containerColor: trackColor
    }));
  }
  return ctx.UI.Row({
    modifier: ctx.Modifier.fillMaxWidth().padding({ top: 10 }),
    verticalAlignment: "center"
  }, children);
}

// ================= 各类请求卡 =================
function renderRequestCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const kind = String(data.kind || "").toLowerCase();

  // 仅作为缺省兜底，不再限制 AI 自定义
  const presetMap: any = {
    change: { label: "变更请求", sub: "需要你批准", icon: "edit_note", color: "#3B82F6" },
    permission: { label: "权限请求", sub: "需要你授权", icon: "verified_user", color: "#F59E0B" },
    rollback: { label: "回滚请求", sub: "需要你确认", icon: "history", color: "#EF4444" },
    confirm: { label: "确认请求", sub: "请确认是否继续", icon: "task_alt", color: "#10B981" },
  };
  const preset = presetMap[kind] || {};

  // 所有文本均允许 AI 覆盖
  const title = data.title || preset.label || "请求";
  const subtitle = data.subtitle !== undefined ? data.subtitle : (data.title ? "" : (preset.sub || ""));
  const description = data.description || data.content || data.desc || data.message || "";
  const iconName = data.icon || preset.icon || "assignment";
  const accent = resolveAccentColor(c, data.accentColor || data.color, preset.color || "#6366F1");
  const badge = data.badge || data.status || data.tag || "";
  const badgeColor = resolveAccentColor(c, data.badgeColor || data.statusColor, accent);
  const time = data.time || data.timestamp || "";
  const requestId = data.requestId || data.id || "";
  const note = data.note || data.hint || data.footer || "";
  const style = String(data.style || "tonal").toLowerCase();
  const bgOverride = data.bgColor;
  const isDanger = style === "alert" || style === "critical" || data.level === "danger" || data.level === "error";
  const effectiveAccent = isDanger ? "#EF4444" : accent;

  // details 支持数组、对象或字符串
  let detailRows: Array<{ label: string; value: string }> = [];
  const rawDetails = data.details !== undefined ? data.details : data.fields;
  if (Array.isArray(rawDetails)) {
    detailRows = rawDetails.map((d: any) => {
      if (typeof d === "string") return { label: "", value: d };
      return {
        label: String(d.label || d.key || d.name || ""),
        value: String(d.value !== undefined ? d.value : (d.text !== undefined ? d.text : ""))
      };
    });
  } else if (rawDetails && typeof rawDetails === "object") {
    detailRows = Object.keys(rawDetails).map(k => ({
      label: k,
      value: String(rawDetails[k])
    }));
  } else if (typeof rawDetails === "string" && rawDetails.trim()) {
    detailRows = [{ label: "", value: rawDetails }];
  }

  // tags / chips
  const rawTags = data.tags || data.chips;
  const tags: string[] = Array.isArray(rawTags)
    ? rawTags.map((t: any) => String(t))
    : (typeof rawTags === "string" && rawTags.trim() ? [rawTags] : []);

  // 公共小部件
  const renderBadge = () => badge ? ctx.UI.Surface({
    shape: { type: "pill" },
    containerColor: alphaColor(badgeColor, 0.16),
    content: ctx.UI.Text({
      text: String(badge),
      fontSize: 11,
      color: badgeColor,
      modifier: ctx.Modifier.padding({ horizontal: 9, vertical: 4 })
    })
  }) : null;

  const renderTags = () => tags.length > 0 ? ctx.UI.Row({
    modifier: ctx.Modifier.padding({ top: 10 })
  }, tags.slice(0, 4).map(t => ctx.UI.Surface({
    shape: { type: "pill" },
    containerColor: alphaColor(effectiveAccent, 0.12),
    content: ctx.UI.Text({
      text: t,
      fontSize: 11,
      color: effectiveAccent,
      modifier: ctx.Modifier.padding({ horizontal: 8, vertical: 3 })
    }),
    modifier: ctx.Modifier.padding({ end: 6 })
  }))) : null;

  const renderDetails = () => detailRows.length > 0 ? ctx.UI.Column({
    modifier: ctx.Modifier.fillMaxWidth().padding({ top: 10 })
  }, detailRows.map(r => ctx.UI.Row({
    modifier: ctx.Modifier.fillMaxWidth().padding({ vertical: 4 }),
    horizontalArrangement: "spaceBetween",
    verticalAlignment: "center"
  }, [
    r.label ? ctx.UI.Text({
      text: r.label,
      fontSize: 12,
      color: alphaColor(c.onSurfaceVariant, 0.7),
      modifier: ctx.Modifier.padding({ end: 12 })
    }) : null,
    ctx.UI.Text({
      text: r.value,
      fontSize: 12,
      color: c.onSurface,
      modifier: ctx.Modifier.weight(1)
    })
  ].filter(Boolean)))) : null;

  const renderTimeRow = () => (time || requestId) ? ctx.UI.Row({
    modifier: ctx.Modifier.fillMaxWidth().padding({ top: 12 }),
    horizontalArrangement: "spaceBetween",
    verticalAlignment: "center"
  }, [
    ctx.UI.Row({ verticalAlignment: "center" }, [
      ctx.UI.Icon({ name: "schedule", tint: alphaColor(c.onSurfaceVariant, 0.65), size: 13 }),
      ctx.UI.Text({
        text: String(time || "刚刚"),
        fontSize: 11,
        color: alphaColor(c.onSurfaceVariant, 0.7),
        modifier: ctx.Modifier.padding({ start: 4 })
      })
    ]),
    requestId ? ctx.UI.Text({
      text: `#${requestId}`,
      fontSize: 11,
      color: alphaColor(c.onSurfaceVariant, 0.55)
    }) : null
  ].filter(Boolean)) : null;

  const renderNote = () => note ? ctx.UI.Text({
    text: String(note),
    fontSize: 11,
    color: alphaColor(c.onSurfaceVariant, 0.65),
    modifier: ctx.Modifier.padding({ top: 10 })
  }) : null;

  // ===== 样式：banner =====
  if (style === "banner") {
    return ctx.UI.Card({
      modifier: ctx.Modifier.fillMaxWidth().padding(12),
      containerColor: bgOverride || c.surface,
      shape: { type: "rounded", cornerRadius: 16 },
      border: { width: 1, color: c.outlineVariant }
    }, [
      ctx.UI.Column({ modifier: ctx.Modifier.fillMaxWidth() }, [
        ctx.UI.Surface({
          modifier: ctx.Modifier.fillMaxWidth().height(6),
          shape: { type: "rounded", topLeft: 16, topRight: 16 },
          containerColor: effectiveAccent
        }),
        ctx.UI.Column({ modifier: ctx.Modifier.padding(16) }, [
          ctx.UI.Row({ verticalAlignment: "center" }, [
            ctx.UI.Surface({
              width: 40, height: 40,
              shape: { type: "circle" },
              containerColor: alphaColor(effectiveAccent, 0.16),
              content: ctx.UI.Box({ modifier: ctx.Modifier.fillMaxSize(), contentAlignment: "center" }, [
                ctx.UI.Icon({ name: iconName, tint: effectiveAccent, size: 22 })
              ])
            }),
            ctx.UI.Column({ modifier: ctx.Modifier.weight(1).padding({ start: 12 }) }, [
              ctx.UI.Text({ text: title, fontSize: 17, fontWeight: "bold", color: c.onSurface }),
              subtitle ? ctx.UI.Text({
                text: subtitle,
                fontSize: 12,
                fontWeight: "bold",
                color: effectiveAccent,
                modifier: ctx.Modifier.padding({ top: 2 })
              }) : null
            ].filter(Boolean)),
            renderBadge()
          ].filter(Boolean)),
          description ? ctx.UI.Text({ text: description, fontSize: 14, color: c.onSurfaceVariant, modifier: ctx.Modifier.padding({ top: 12 }) }) : null,
          renderDetails(),
          renderTags(),
          renderTimeRow(),
          renderNote()
        ].filter(Boolean))
      ])
    ]);
  }

  // ===== 样式：code / ticket / mono =====
  if (style === "code" || style === "ticket" || style === "mono") {
    return ctx.UI.Card({
      modifier: ctx.Modifier.fillMaxWidth().padding(12),
      containerColor: bgOverride || "#1E1E1E",
      shape: { type: "rounded", cornerRadius: 12 },
      border: { width: 1, color: "#333333" }
    }, [
      ctx.UI.Column({ modifier: ctx.Modifier.fillMaxWidth().padding(16) }, [
        ctx.UI.Row({ verticalAlignment: "center", horizontalArrangement: "spaceBetween" }, [
          ctx.UI.Row({ verticalAlignment: "center" }, [
            ctx.UI.Icon({ name: iconName, tint: effectiveAccent, size: 18 }),
            ctx.UI.Text({ text: title, fontSize: 15, fontWeight: "bold", color: "#FFFFFF", modifier: ctx.Modifier.padding({ start: 8 }) })
          ]),
          badge ? ctx.UI.Surface({
            shape: { type: "pill" },
            containerColor: alphaColor(effectiveAccent, 0.22),
            content: ctx.UI.Text({
              text: String(badge),
              fontSize: 11,
              color: effectiveAccent,
              modifier: ctx.Modifier.padding({ horizontal: 8, vertical: 3 })
            })
          }) : null
        ].filter(Boolean)),
        subtitle ? ctx.UI.Text({ text: subtitle, fontSize: 12, color: effectiveAccent, modifier: ctx.Modifier.padding({ top: 4 }) }) : null,
        description ? ctx.UI.Text({
          text: description,
          fontSize: 13,
          color: "#D4D4D4",
          fontFamily: "monospace",
          modifier: ctx.Modifier.padding({ top: 10 })
        }) : null,
        detailRows.length > 0 ? ctx.UI.Column({
          modifier: ctx.Modifier.fillMaxWidth().padding({ top: 8 })
        }, detailRows.map(r => ctx.UI.Row({
          modifier: ctx.Modifier.fillMaxWidth().padding({ vertical: 3 }),
          horizontalArrangement: "spaceBetween"
        }, [
          r.label ? ctx.UI.Text({ text: r.label, fontSize: 12, color: "#888888", fontFamily: "monospace" }) : null,
          ctx.UI.Text({ text: r.value, fontSize: 12, color: "#E5E5E5", fontFamily: "monospace", modifier: ctx.Modifier.weight(1) })
        ].filter(Boolean)))) : null,
        renderTags(),
        time ? ctx.UI.Text({
          text: String(time),
          fontSize: 11,
          color: "#737373",
          fontFamily: "monospace",
          modifier: ctx.Modifier.padding({ top: 10 })
        }) : null,
        requestId ? ctx.UI.Text({
          text: `#${requestId}`,
          fontSize: 11,
          color: "#737373",
          fontFamily: "monospace",
          modifier: ctx.Modifier.padding({ top: 2 })
        }) : null,
        renderNote()
      ].filter(Boolean))
    ]);
  }

  // ===== 样式：outlined =====
  if (style === "outlined") {
    return ctx.UI.Card({
      modifier: ctx.Modifier.fillMaxWidth().padding(12),
      containerColor: bgOverride || c.surface,
      shape: { type: "rounded", cornerRadius: 14 },
      border: { width: 1, color: alphaColor(effectiveAccent, 0.5) }
    }, [
      ctx.UI.Row({ modifier: ctx.Modifier.fillMaxWidth(), verticalAlignment: "center" }, [
        ctx.UI.Surface({
          width: 4,
          modifier: ctx.Modifier.fillMaxHeight(),
          containerColor: effectiveAccent
        }),
        ctx.UI.Column({ modifier: ctx.Modifier.weight(1).padding(16) }, [
          ctx.UI.Row({ verticalAlignment: "center", horizontalArrangement: "spaceBetween" }, [
            ctx.UI.Text({ text: title, fontSize: 16, fontWeight: "bold", color: c.onSurface, modifier: ctx.Modifier.weight(1) }),
            renderBadge()
          ].filter(Boolean)),
          subtitle ? ctx.UI.Text({ text: subtitle, fontSize: 12, color: effectiveAccent, fontWeight: "bold", modifier: ctx.Modifier.padding({ top: 3 }) }) : null,
          description ? ctx.UI.Text({ text: description, fontSize: 13, color: c.onSurfaceVariant, modifier: ctx.Modifier.padding({ top: 8 }) }) : null,
          renderDetails(),
          renderTags(),
          renderTimeRow(),
          renderNote()
        ].filter(Boolean))
      ])
    ]);
  }

  // ===== 样式：minimal / flat / text =====
  if (style === "minimal" || style === "flat" || style === "text") {
    return ctx.UI.Card({
      modifier: ctx.Modifier.fillMaxWidth().padding(12),
      containerColor: bgOverride || "transparent",
      shape: { type: "rounded", cornerRadius: 12 }
    }, [
      ctx.UI.Column({ modifier: ctx.Modifier.fillMaxWidth().padding(14) }, [
        ctx.UI.Row({ verticalAlignment: "center" }, [
          ctx.UI.Icon({ name: iconName, tint: effectiveAccent, size: 20 }),
          ctx.UI.Text({ text: title, fontSize: 15, fontWeight: "bold", color: c.onSurface, modifier: ctx.Modifier.padding({ start: 8 }).weight(1) }),
          renderBadge()
        ].filter(Boolean)),
        subtitle ? ctx.UI.Text({ text: subtitle, fontSize: 12, color: alphaColor(c.onSurfaceVariant, 0.8), modifier: ctx.Modifier.padding({ top: 4, start: 28 }) }) : null,
        description ? ctx.UI.Text({ text: description, fontSize: 13, color: c.onSurfaceVariant, modifier: ctx.Modifier.padding({ top: 8, start: 28 }) }) : null,
        detailRows.length > 0 ? ctx.UI.Column({ modifier: ctx.Modifier.padding({ top: 8, start: 28 }) }, detailRows.map(r => ctx.UI.Row({
          modifier: ctx.Modifier.fillMaxWidth().padding({ vertical: 3 }),
          horizontalArrangement: "spaceBetween"
        }, [
          r.label ? ctx.UI.Text({ text: r.label, fontSize: 12, color: alphaColor(c.onSurfaceVariant, 0.7) }) : null,
          ctx.UI.Text({ text: r.value, fontSize: 12, color: c.onSurface, modifier: ctx.Modifier.weight(1) })
        ].filter(Boolean)))) : null,
        renderTags(),
        renderTimeRow(),
        renderNote()
      ].filter(Boolean))
    ]);
  }

  // ===== 默认 / tonal / alert / critical =====
  const containerBg = bgOverride || (isDanger ? alphaColor("#EF4444", 0.10) : c.surfaceVariant);
  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: containerBg,
    shape: { type: "rounded", cornerRadius: 16 }
  }, [
    ctx.UI.Column({ modifier: ctx.Modifier.fillMaxWidth().padding(16) }, [
      ctx.UI.Row({ verticalAlignment: "center" }, [
        ctx.UI.Surface({
          width: 42, height: 42,
          shape: { type: "rounded", cornerRadius: 12 },
          containerColor: alphaColor(effectiveAccent, 0.18),
          content: ctx.UI.Box({ modifier: ctx.Modifier.fillMaxSize(), contentAlignment: "center" }, [
            ctx.UI.Icon({ name: iconName, tint: effectiveAccent, size: 22 })
          ])
        }),
        ctx.UI.Column({ modifier: ctx.Modifier.weight(1).padding({ start: 12 }) }, [
          ctx.UI.Text({ text: title, fontSize: 16, fontWeight: "bold", color: c.onSurface }),
          subtitle ? ctx.UI.Text({
            text: subtitle,
            fontSize: 12,
            color: alphaColor(c.onSurfaceVariant, 0.78),
            modifier: ctx.Modifier.padding({ top: 2 })
          }) : null
        ].filter(Boolean)),
        renderBadge()
      ].filter(Boolean)),
      description ? ctx.UI.Text({
        text: description,
        fontSize: 14,
        color: c.onSurfaceVariant,
        modifier: ctx.Modifier.padding({ top: 12 })
      }) : null,
      renderDetails(),
      renderTags(),
      renderTimeRow(),
      renderNote()
    ].filter(Boolean))
  ]);
}

// ================= 画布卡片（AI JSON 控制 Canvas，自动 fraction -> dp） =================
function renderCanvasCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const toFinite = (v: any, fallback: number) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  };

  // 限制请求尺寸在合理范围
  const requestedWidth = Math.min(480, Math.max(120, toFinite(data.width, 300)));
  const requestedHeight = Math.min(600, Math.max(80, toFinite(data.height, 180)));

  const MAX_SAFE_WIDTH = 260;
  const scale = requestedWidth > MAX_SAFE_WIDTH ? MAX_SAFE_WIDTH / requestedWidth : 1;
  const width = Math.max(120, Math.round(requestedWidth * scale));
  const height = Math.min(600, Math.max(60, Math.round(requestedHeight * scale)));

  const rawCommands = Array.isArray(data.commands) ? data.commands.slice(0, 120) : [];
  const { canvasCommands, overlays } = prepareCanvasPayload(
    ctx,
    rawCommands,
    width,
    height,
    c,
    requestedWidth,
    requestedHeight
  );

  const boxChildren: any[] = [
    ctx.UI.Canvas({
      width: width,
      height: height,
      commands: canvasCommands
    })
  ];
  overlays.slice(0, 40).forEach((ov: any) => boxChildren.push(ov));

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: data.backgroundColor || c.surface,
    shape: { type: "rounded", cornerRadius: 16 },
    border: data.backgroundColor ? undefined : { width: 1, color: c.outlineVariant }
  }, [
    ctx.UI.Column({ modifier: ctx.Modifier.fillMaxWidth().padding(data.title ? 14 : 8) }, [
      data.title ? ctx.UI.Text({
        text: data.title,
        fontSize: 14,
        fontWeight: "bold",
        color: c.onSurface,
        modifier: ctx.Modifier.padding({ bottom: 8 })
      }) : null,
      ctx.UI.Box({
        modifier: ctx.Modifier.fillMaxWidth(),
        contentAlignment: "center"
      }, [
        ctx.UI.Box({
          modifier: ctx.Modifier.width(width).height(height),
          contentAlignment: "topStart"
        }, boxChildren)
      ])
    ].filter(Boolean))
  ]);
}

function prepareCanvasPayload(
  ctx: any,
  rawCommands: any[],
  width: number,
  height: number,
  c: any,
  logicalWidth?: number,
  logicalHeight?: number
): { canvasCommands: any[]; overlays: any[] } {
  const MAX_CANVAS_COMMANDS = 600;
  const MAX_PATH_POINTS = 200;
  const minDim = Math.min(width, height);
  const logicalW = (logicalWidth && Number.isFinite(logicalWidth) && logicalWidth > 0) ? logicalWidth : width;
  const logicalH = (logicalHeight && Number.isFinite(logicalHeight) && logicalHeight > 0) ? logicalHeight : height;
  const scaleX = width / logicalW;
  const scaleY = height / logicalH;
  const scaleMin = Math.min(scaleX, scaleY);

  const canvasCommands: any[] = [];
  const overlays: any[] = [];

  const finiteNum = (v: any, fallback: number = 0) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  };

  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

  const pushCmd = (cmd: any) => {
    if (!cmd || canvasCommands.length >= MAX_CANVAS_COMMANDS) return false;
    canvasCommands.push(cmd);
    return true;
  };

  const collectNumsFromPath = (path: any): number[] => {
    const arr: number[] = [];
    if (!path) return arr;
    if (Array.isArray(path)) {
      for (const op of path) {
        if (Array.isArray(op)) {
          op.forEach(v => {
            const n = Number(v);
            if (Number.isFinite(n) && n !== 0) arr.push(n);
          });
        } else if (op && typeof op === "object") {
          ["x", "y", "x1", "y1", "x2", "y2", "x3", "y3"].forEach(k => {
            if (op[k] !== undefined && op[k] !== null && op[k] !== "") {
              const n = Number(op[k]);
              if (Number.isFinite(n) && n !== 0) arr.push(n);
            }
          });
        }
      }
    } else if (typeof path === "string") {
      const matches = path.match(/-?\d*\.?\d+/g) || [];
      matches.forEach(m => {
        const n = Number(m);
        if (Number.isFinite(n) && n !== 0) arr.push(n);
      });
    }
    return arr;
  };

  const detectFraction = (cmd: any): boolean => {
    const u = String(cmd.unit || "").toLowerCase();
    if (u === "fraction") return true;
    if (u === "dp" || u === "px") return false;

    const typeRaw = String(cmd.type || "").toLowerCase();
    if (
      typeRaw === "drawpath" || typeRaw === "draw_path" ||
      typeRaw === "path" || typeRaw === "polygon" || typeRaw === "polyline"
    ) {
      const nums = [
        ...collectNumsFromPath(cmd.path),
        ...collectNumsFromPath(cmd.ops),
        ...collectNumsFromPath(cmd.points),
        ...collectNumsFromPath(cmd.d || cmd.data)
      ];
      if (nums.length === 0) return false;
      return nums.every(n => Math.abs(n) <= 1.5);
    }

    const candidates: number[] = [];
    ["x", "y", "cx", "cy", "x1", "y1", "x2", "y2", "width", "height", "radius", "cornerRadius"].forEach(k => {
      if (cmd[k] !== undefined && cmd[k] !== null && cmd[k] !== "") {
        const n = Number(cmd[k]);
        if (Number.isFinite(n) && n !== 0) candidates.push(n);
      }
    });
    if (candidates.length === 0) return false;
    return candidates.every(n => Math.abs(n) <= 1.5);
  };

  const sx = (v: any, isFrac: boolean) => {
    const n = finiteNum(v, 0);
    const val = isFrac ? n * width : n * scaleX;
    return clamp(val, -width * 2, width * 3);
  };
  const sy = (v: any, isFrac: boolean) => {
    const n = finiteNum(v, 0);
    const val = isFrac ? n * height : n * scaleY;
    return clamp(val, -height * 2, height * 3);
  };
  const ss = (v: any, isFrac: boolean, fallback: number = 0) => {
    const n = finiteNum(v, fallback);
    const val = isFrac ? n * minDim : n * scaleMin;
    return clamp(val, 0, Math.max(width, height) * 2);
  };

  const resolveColor = (raw: any, fallback: any) => {
    if (typeof raw === "string" && raw.trim()) return raw;
    return raw || fallback;
  };

  const parseSvgPath = (d: string, isFrac: boolean): Array<Array<{ x: number; y: number }>> => {
    const tokens = d.match(/[a-zA-Z]|-?\d*\.?\d+/g) || [];
    const subpaths: Array<Array<{ x: number; y: number }>> = [];
    let current: Array<{ x: number; y: number }> = [];
    let idx = 0;
    let cmd = "";
    let curX = 0, curY = 0, startX = 0, startY = 0;

    const isRel = () => cmd === cmd.toLowerCase();
    const flush = () => {
      if (current.length >= 2) subpaths.push(current.slice(0, MAX_PATH_POINTS));
      current = [];
    };
    const pushPoint = (x: number, y: number) => {
      if (current.length < MAX_PATH_POINTS) {
        current.push({ x: sx(x, isFrac), y: sy(y, isFrac) });
      }
      curX = x;
      curY = y;
    };

    while (idx < tokens.length) {
      const t = tokens[idx];
      if (/^[a-zA-Z]$/.test(t)) {
        cmd = t;
        idx++;
        if (cmd.toLowerCase() === "z") {
          if (current.length >= 2) {
            current.push({ x: sx(startX, isFrac), y: sy(startY, isFrac) });
          }
          flush();
          curX = startX;
          curY = startY;
        }
        continue;
      }
      const cLow = cmd.toLowerCase();
      if (cLow === "m") {
        flush();
        const x = finiteNum(tokens[idx++], 0);
        const y = finiteNum(tokens[idx++], 0);
        const nx = isRel() ? curX + x : x;
        const ny = isRel() ? curY + y : y;
        startX = nx;
        startY = ny;
        curX = nx;
        curY = ny;
        current.push({ x: sx(nx, isFrac), y: sy(ny, isFrac) });
        cmd = isRel() ? "l" : "L";
      } else if (cLow === "l") {
        const x = finiteNum(tokens[idx++], 0);
        const y = finiteNum(tokens[idx++], 0);
        pushPoint(isRel() ? curX + x : x, isRel() ? curY + y : y);
      } else if (cLow === "h") {
        const x = finiteNum(tokens[idx++], 0);
        pushPoint(isRel() ? curX + x : x, curY);
      } else if (cLow === "v") {
        const y = finiteNum(tokens[idx++], 0);
        pushPoint(curX, isRel() ? curY + y : y);
      } else if (cLow === "q") {
        const cx = finiteNum(tokens[idx++], 0);
        const cy = finiteNum(tokens[idx++], 0);
        const x = finiteNum(tokens[idx++], 0);
        const y = finiteNum(tokens[idx++], 0);
        const acx = isRel() ? curX + cx : cx;
        const acy = isRel() ? curY + cy : cy;
        const ax = isRel() ? curX + x : x;
        const ay = isRel() ? curY + y : y;
        const px0 = curX, py0 = curY;
        for (let i = 1; i <= 10; i++) {
          const tt = i / 10;
          const mt = 1 - tt;
          pushPoint(
            mt * mt * px0 + 2 * mt * tt * acx + tt * tt * ax,
            mt * mt * py0 + 2 * mt * tt * acy + tt * tt * ay
          );
        }
      } else if (cLow === "c") {
        const c1x = finiteNum(tokens[idx++], 0);
        const c1y = finiteNum(tokens[idx++], 0);
        const c2x = finiteNum(tokens[idx++], 0);
        const c2y = finiteNum(tokens[idx++], 0);
        const x = finiteNum(tokens[idx++], 0);
        const y = finiteNum(tokens[idx++], 0);
        const ac1x = isRel() ? curX + c1x : c1x;
        const ac1y = isRel() ? curY + c1y : c1y;
        const ac2x = isRel() ? curX + c2x : c2x;
        const ac2y = isRel() ? curY + c2y : c2y;
        const ax = isRel() ? curX + x : x;
        const ay = isRel() ? curY + y : y;
        const px0 = curX, py0 = curY;
        for (let i = 1; i <= 14; i++) {
          const tt = i / 14;
          const mt = 1 - tt;
          pushPoint(
            mt * mt * mt * px0 + 3 * mt * mt * tt * ac1x + 3 * mt * tt * tt * ac2x + tt * tt * tt * ax,
            mt * mt * mt * py0 + 3 * mt * mt * tt * ac1y + 3 * mt * tt * tt * ac2y + tt * tt * tt * ay
          );
        }
      } else {
        idx++;
      }
    }
    flush();
    return subpaths;
  };

  const parsePointsData = (raw: any, isFrac: boolean): Array<Array<{ x: number; y: number }>> => {
    const subpaths: Array<Array<{ x: number; y: number }>> = [];

    const readPoint = (p: any): { x: number; y: number } | null => {
      if (Array.isArray(p) && p.length >= 2) {
        return { x: sx(p[0], isFrac), y: sy(p[1], isFrac) };
      }
      if (p && typeof p === "object") {
        const xv = p.x !== undefined ? p.x : (p.x1 !== undefined ? p.x1 : p.cx);
        const yv = p.y !== undefined ? p.y : (p.y1 !== undefined ? p.y1 : p.cy);
        if (xv !== undefined && yv !== undefined) {
          return { x: sx(xv, isFrac), y: sy(yv, isFrac) };
        }
      }
      return null;
    };

    const ops = raw.path || raw.ops;
    if (Array.isArray(ops) && ops.length > 0) {
      const hasTypedOp = ops.some((o: any) => o && typeof o === "object" && (
        o.type !== undefined || o.action !== undefined || o.op !== undefined
      ));

      if (!hasTypedOp) {
        const pts: Array<{ x: number; y: number }> = [];
        ops.slice(0, MAX_PATH_POINTS).forEach((o: any) => {
          const pt = readPoint(o);
          if (pt) pts.push(pt);
        });
        if (pts.length >= 2) subpaths.push(pts);
        return subpaths;
      }

      const polygons: Array<Array<{ x: number; y: number }>> = [];
      let current: Array<{ x: number; y: number }> = [];
      let curX = 0, curY = 0, startX = 0, startY = 0;

      const normOp = (t: any): string => {
        const s = String(t || "").trim().toLowerCase().replace(/[_-]/g, "");
        if (s === "moveto" || s === "m") return "moveto";
        if (s === "lineto" || s === "l") return "lineto";
        if (s === "quadto" || s === "q" || s === "quadratic" || s === "curve") return "quadto";
        if (s === "cubicto" || s === "c") return "cubicto";
        if (s === "close" || s === "z" || s === "closepath") return "close";
        return s;
      };

      const flushCur = () => {
        if (current.length >= 2) polygons.push(current.slice(0, MAX_PATH_POINTS));
        current = [];
      };

      ops.slice(0, 300).forEach((op: any) => {
        if (!op || typeof op !== "object") return;
        const ot = normOp(op.type !== undefined ? op.type : (op.action !== undefined ? op.action : op.op));
        const ox = op.x !== undefined ? op.x : op.x1;
        const oy = op.y !== undefined ? op.y : op.y1;
        if (ot === "moveto") {
          flushCur();
          curX = sx(ox, isFrac);
          curY = sy(oy, isFrac);
          startX = curX;
          startY = curY;
          current.push({ x: curX, y: curY });
        } else if (ot === "lineto") {
          curX = sx(ox, isFrac);
          curY = sy(oy, isFrac);
          if (current.length < MAX_PATH_POINTS) current.push({ x: curX, y: curY });
        } else if (ot === "quadto") {
          const cpx = sx(op.x1, isFrac);
          const cpy = sy(op.y1, isFrac);
          const nx = sx(op.x2 !== undefined ? op.x2 : op.x, isFrac);
          const ny = sy(op.y2 !== undefined ? op.y2 : op.y, isFrac);
          const px0 = curX, py0 = curY;
          for (let i = 1; i <= 10 && current.length < MAX_PATH_POINTS; i++) {
            const tt = i / 10;
            const mt = 1 - tt;
            current.push({
              x: mt * mt * px0 + 2 * mt * tt * cpx + tt * tt * nx,
              y: mt * mt * py0 + 2 * mt * tt * cpy + tt * tt * ny
            });
          }
          curX = nx;
          curY = ny;
        } else if (ot === "cubicto") {
          const c1x = sx(op.x1, isFrac);
          const c1y = sy(op.y1, isFrac);
          const c2x = sx(op.x2, isFrac);
          const c2y = sy(op.y2, isFrac);
          const nx = sx(op.x3, isFrac);
          const ny = sy(op.y3, isFrac);
          const px0 = curX, py0 = curY;
          for (let i = 1; i <= 14 && current.length < MAX_PATH_POINTS; i++) {
            const tt = i / 14;
            const mt = 1 - tt;
            current.push({
              x: mt * mt * mt * px0 + 3 * mt * mt * tt * c1x + 3 * mt * tt * tt * c2x + tt * tt * tt * nx,
              y: mt * mt * mt * py0 + 3 * mt * mt * tt * c1y + 3 * mt * tt * tt * c2y + tt * tt * tt * ny
            });
          }
          curX = nx;
          curY = ny;
        } else if (ot === "close") {
          curX = startX;
          curY = startY;
          if (current.length >= 2 && current.length < MAX_PATH_POINTS) {
            const first = current[0];
            const last = current[current.length - 1];
            if (Math.hypot(first.x - last.x, first.y - last.y) > 0.01) {
              current.push({ x: first.x, y: first.y });
            }
          }
          flushCur();
        }
      });
      flushCur();
      return polygons;
    }

    const rawPts = raw.points || raw.vertices || raw.coords;
    if (Array.isArray(rawPts) && rawPts.length > 0) {
      const pts: Array<{ x: number; y: number }> = [];
      if (typeof rawPts[0] === "number") {
        for (let i = 0; i + 1 < rawPts.length && pts.length < MAX_PATH_POINTS; i += 2) {
          pts.push({ x: sx(rawPts[i], isFrac), y: sy(rawPts[i + 1], isFrac) });
        }
      } else {
        rawPts.slice(0, MAX_PATH_POINTS).forEach((p: any) => {
          const pt = readPoint(p);
          if (pt) pts.push(pt);
        });
      }
      if (pts.length >= 2) subpaths.push(pts);
      return subpaths;
    }

    const dStr = raw.d || raw.data || raw.svgPath;
    if (typeof dStr === "string" && dStr.trim()) {
      return parseSvgPath(dStr, isFrac);
    }

    return subpaths;
  };

  // 安全扫描线填充：裁剪到画布可见范围，限制指令数量
  const fillRoundRect = (
    x: number, y: number, w: number, h: number, r: number, color: any, alpha: any
  ) => {
    if (![x, y, w, h, r].every(Number.isFinite)) return;
    if (w <= 0 || h <= 0) return;
    if (canvasCommands.length >= MAX_CANVAS_COMMANDS) return;

    // 裁剪到可见画布
    const visX1 = Math.max(0, x);
    const visY1 = Math.max(0, y);
    const visX2 = Math.min(width, x + w);
    const visY2 = Math.min(height, y + h);
    if (visX2 <= visX1 || visY2 <= visY1) return;

    const rad = Math.max(0, Math.min(r, w / 2, h / 2));
    const spanY = visY2 - visY1;
    const step = Math.max(1.0, spanY / 240); // 最多约 240 条扫描线
    const sw = Math.min(4.0, step + 0.8);

    for (let yy = visY1 + step / 2; yy < visY2; yy += step) {
      if (canvasCommands.length >= MAX_CANVAS_COMMANDS) break;

      let xL = x;
      let xR = x + w;
      if (rad > 0 && yy < y + rad) {
        const dy = (y + rad) - yy;
        const dx = rad - Math.sqrt(Math.max(0, rad * rad - dy * dy));
        xL = x + dx;
        xR = x + w - dx;
      } else if (rad > 0 && yy > y + h - rad) {
        const dy = yy - (y + h - rad);
        const dx = rad - Math.sqrt(Math.max(0, rad * rad - dy * dy));
        xL = x + dx;
        xR = x + w - dx;
      }

      const cx1 = Math.max(visX1, xL);
      const cx2 = Math.min(visX2, xR);
      if (cx2 - cx1 < 0.4) continue;

      const cmd: any = {
        type: "line",
        x1: cx1,
        y1: yy,
        x2: cx2,
        y2: yy,
        color: color,
        strokeWidth: sw,
        unit: "dp"
      };
      if (alpha !== undefined && Number.isFinite(alpha)) cmd.alpha = alpha;
      pushCmd(cmd);
    }
  };

  for (const raw of rawCommands) {
    if (!raw || typeof raw !== "object") continue;
    const typeRaw = String(raw.type || "").toLowerCase();
    const isFrac = detectFraction(raw);
    const color = resolveColor(raw.color, c.primary);
    const alphaVal = raw.alpha !== undefined ? finiteNum(raw.alpha, 1) : undefined;

    // 文本 overlay
    if (typeRaw === "text" || typeRaw === "drawtext") {
      if (overlays.length >= 40) continue;
      const fontSize = clamp(ss(raw.fontSize, isFrac, 14) || 14, 8, 72);
      const x = clamp(sx(raw.x, isFrac), 0, width);
      const y = clamp(sy(raw.y, isFrac), 0, height);
      overlays.push(ctx.UI.Text({
        text: String(raw.text || "").slice(0, 200),
        fontSize: fontSize,
        color: color,
        fontWeight: raw.fontWeight ? String(raw.fontWeight) : "normal",
        maxLines: 3,
        modifier: ctx.Modifier.offset(x, Math.max(0, y - fontSize * 0.85))
      }));
      continue;
    }

    // 图标 overlay
    if (typeRaw === "drawicon" || typeRaw === "icon") {
      if (overlays.length >= 40) continue;
      const size = clamp(ss(raw.size, isFrac, 24) || 24, 10, 64);
      const x = clamp(sx(raw.x, isFrac), 0, width);
      const y = clamp(sy(raw.y, isFrac), 0, height);
      overlays.push(ctx.UI.Icon({
        name: String(raw.icon || "star"),
        tint: color,
        size: size,
        modifier: ctx.Modifier.offset(Math.max(0, x - size / 2), Math.max(0, y - size / 2))
      }));
      continue;
    }

    // drawPath
    if (
      typeRaw === "drawpath" || typeRaw === "draw_path" ||
      typeRaw === "path" || typeRaw === "polygon" || typeRaw === "polyline"
    ) {
      const sw = clamp(ss(raw.strokeWidth, isFrac, 2) || 2, 1, 12);
      const style = String(raw.style || (typeRaw === "polygon" ? "fill" : "stroke")).toLowerCase();
      const polygons = parsePointsData(raw, isFrac);

      for (const poly of polygons) {
        if (poly.length < 2 || canvasCommands.length >= MAX_CANVAS_COMMANDS) continue;
        const pathOps: any[] = [];
        poly.forEach((p, idx) => {
          pathOps.push({ type: idx === 0 ? "moveTo" : "lineTo", x: p.x, y: p.y });
        });

        const shouldClose = typeRaw === "polygon" || style === "fill" || raw.closed === true || raw.close === true;
        if (shouldClose) {
          const first = poly[0];
          const last = poly[poly.length - 1];
          if (Math.hypot(first.x - last.x, first.y - last.y) > 0.01) {
            pathOps.push({ type: "close" });
          }
        }

        if (style === "fill" && pathOps.length >= 3) {
          const cmd: any = {
            type: "drawPath",
            path: pathOps,
            style: "fill",
            color: color,
            strokeWidth: sw,
            unit: "dp"
          };
          if (alphaVal !== undefined && Number.isFinite(alphaVal)) cmd.alpha = alphaVal;
          pushCmd(cmd);
        }

        if (style === "stroke" || raw.stroke === true || raw.strokeWidth !== undefined) {
          const cmd: any = {
            type: "drawPath",
            path: pathOps,
            style: "stroke",
            strokeWidth: sw,
            color: color,
            unit: "dp"
          };
          if (alphaVal !== undefined && Number.isFinite(alphaVal)) cmd.alpha = alphaVal;
          pushCmd(cmd);
        }
      }
      continue;
    }

    // line
    if (typeRaw === "line" || typeRaw === "drawline") {
      const x1 = sx(raw.x1, isFrac), y1 = sy(raw.y1, isFrac);
      const x2 = sx(raw.x2, isFrac), y2 = sy(raw.y2, isFrac);
      if (Math.hypot(x2 - x1, y2 - y1) >= 0.01) {
        const cmd: any = {
          type: "line",
          x1, y1, x2, y2,
          color: color,
          strokeWidth: clamp(ss(raw.strokeWidth, isFrac, 2) || 2, 1, 12),
          unit: "dp"
        };
        if (alphaVal !== undefined && Number.isFinite(alphaVal)) cmd.alpha = alphaVal;
        pushCmd(cmd);
      }
      continue;
    }

    // circle
    if (typeRaw === "circle" || typeRaw === "drawcircle") {
      const cmd: any = {
        type: "circle",
        cx: sx(raw.cx, isFrac),
        cy: sy(raw.cy, isFrac),
        radius: clamp(ss(raw.radius, isFrac, 10) || 10, 1, Math.max(width, height)),
        color: color,
        filled: raw.filled !== false,
        strokeWidth: clamp(ss(raw.strokeWidth, isFrac, 2) || 2, 1, 12),
        unit: "dp"
      };
      if (alphaVal !== undefined && Number.isFinite(alphaVal)) cmd.alpha = alphaVal;
      pushCmd(cmd);
      continue;
    }

    // roundRect
    if (typeRaw === "roundrect" || typeRaw === "roundedrect" || typeRaw === "drawroundrect") {
      const x = sx(raw.x, isFrac);
      const y = sy(raw.y, isFrac);
      const w = clamp(sx(raw.width, isFrac), 0, width * 2);
      const h = clamp(sy(raw.height, isFrac), 0, height * 2);
      const r = clamp(ss(raw.cornerRadius !== undefined ? raw.cornerRadius : raw.radius, isFrac, 8) || 8, 0, Math.max(w, h));
      const wantFill = raw.filled !== false && String(raw.style || "").toLowerCase() !== "stroke";
      const wantStroke = raw.filled === false || raw.stroke === true || String(raw.style || "").toLowerCase() === "stroke" || raw.strokeWidth !== undefined;

      if (wantFill) {
        fillRoundRect(x, y, w, h, r, color, alphaVal);
      }
      if (wantStroke) {
        const cmd: any = {
          type: "roundRect",
          x, y, width: w, height: h,
          radius: r,
          color: color,
          filled: false,
          strokeWidth: clamp(ss(raw.strokeWidth, isFrac, 2) || 2, 1, 12),
          unit: "dp"
        };
        if (alphaVal !== undefined && Number.isFinite(alphaVal)) cmd.alpha = alphaVal;
        pushCmd(cmd);
      }
      continue;
    }

    // rect
    if (typeRaw === "rect" || typeRaw === "rectangle" || typeRaw === "drawrect") {
      const x = sx(raw.x, isFrac);
      const y = sy(raw.y, isFrac);
      const w = clamp(sx(raw.width, isFrac), 0, width * 2);
      const h = clamp(sy(raw.height, isFrac), 0, height * 2);
      const wantFill = raw.filled !== false && String(raw.style || "").toLowerCase() !== "stroke";
      const wantStroke = raw.filled === false || raw.stroke === true || String(raw.style || "").toLowerCase() === "stroke" || raw.strokeWidth !== undefined;

      if (wantFill) {
        fillRoundRect(x, y, w, h, 0, color, alphaVal);
      }
      if (wantStroke) {
        const cmd: any = {
          type: "rect",
          x, y, width: w, height: h,
          color: color,
          filled: false,
          strokeWidth: clamp(ss(raw.strokeWidth, 2) || 2, 1, 12),
          unit: "dp"
        };
        if (alphaVal !== undefined && Number.isFinite(alphaVal)) cmd.alpha = alphaVal;
        pushCmd(cmd);
      }
      continue;
    }
  }

  return { canvasCommands, overlays };
}

function normalizeCanvasCommands(commands: any[], width: number, height: number): any[] {
  const minDim = Math.min(width, height);

  const scaleX = (v: any, unit: any) => {
    const n = Number(v);
    if (isNaN(n)) return v;
    if (unit === "fraction") return n * width;
    return n;
  };
  const scaleY = (v: any, unit: any) => {
    const n = Number(v);
    if (isNaN(n)) return v;
    if (unit === "fraction") return n * height;
    return n;
  };
  const scaleSize = (v: any, unit: any) => {
    const n = Number(v);
    if (isNaN(n)) return v;
    if (unit === "fraction") return n * minDim;
    return n;
  };

  return commands.map((cmd: any) => {
    if (!cmd || typeof cmd !== "object") return cmd;
    const origUnit = cmd.unit;
    const unit = origUnit === "fraction" ? "fraction" : "dp";
    const out: any = { ...cmd, unit: "dp" };

    // 坐标字段
    ["x", "x1", "x2", "cx"].forEach(k => {
      if (out[k] !== undefined) out[k] = scaleX(out[k], unit);
    });
    ["y", "y1", "y2", "cy"].forEach(k => {
      if (out[k] !== undefined) out[k] = scaleY(out[k], unit);
    });
    // 宽高
    if (out.width !== undefined) out.width = scaleX(out.width, unit);
    if (out.height !== undefined) out.height = scaleY(out.height, unit);
    // 尺寸/半径/线宽/字号
    ["radius", "cornerRadius", "strokeWidth", "fontSize", "size"].forEach(k => {
      if (out[k] !== undefined) out[k] = scaleSize(out[k], unit);
    });

    // drawPath 路径归一化
    if (cmd.type === "drawPath" && Array.isArray(cmd.path)) {
      out.path = cmd.path.map((op: any) => {
        const nop: any = { ...op };
        ["x", "x1", "x2", "x3"].forEach(k => {
          if (nop[k] !== undefined) nop[k] = scaleX(nop[k], unit);
        });
        ["y", "y1", "y2", "y3"].forEach(k => {
          if (nop[k] !== undefined) nop[k] = scaleY(nop[k], unit);
        });
        return nop;
      });
    }

    return out;
  });
}

// ================= HTML / WebView 卡片 =================
function renderHtmlCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const height = Math.max(80, Number(data.height) || 220);
  const rawHtml = String(data.html || "<div style='padding:16px'>Empty HTML</div>");

  const isFullDoc = /<html[\s>]/i.test(rawHtml);
  const wrappedHtml = isFullDoc ? rawHtml : `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<style>
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 12px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: transparent; color: ${data.textColor || "#1F2937"}; word-break: break-word; }
  body { background: ${data.htmlBackground || "transparent"}; }
</style>
</head>
<body>${rawHtml}</body>
</html>`;

  const hasWebView = ctx.UI && typeof ctx.UI.WebView === "function";
  if (!hasWebView) {
    return ctx.UI.Card({
      modifier: ctx.Modifier.fillMaxWidth().padding(12),
      containerColor: c.surfaceVariant,
      shape: { type: "rounded", cornerRadius: 12 }
    }, [
      ctx.UI.Column({ modifier: ctx.Modifier.padding(16) }, [
        ctx.UI.Text({ text: "HTML 卡片（当前宿主不支持 WebView 渲染）", fontSize: 13, color: c.onSurfaceVariant }),
        ctx.UI.Text({ text: rawHtml.substring(0, 200), fontSize: 11, color: alphaColor(c.onSurfaceVariant, 0.7), modifier: ctx.Modifier.padding({ top: 6 }) })
      ])
    ]);
  }

  // 稳定 key，避免流式更新时反复销毁重建 WebView 触发 _reportSurfaceSize 异常
  const htmlKey = "sc_html_" + rawHtml.length + "_" + height;

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: data.containerColor || c.surface,
    shape: { type: "rounded", cornerRadius: 16 },
    border: data.border === false ? undefined : { width: 1, color: c.outlineVariant }
  }, [
    ctx.UI.Column({ modifier: ctx.Modifier.fillMaxWidth().padding(data.title ? 12 : 6) }, [
      data.title ? ctx.UI.Text({
        text: data.title,
        fontSize: 14,
        fontWeight: "bold",
        color: c.onSurface,
        modifier: ctx.Modifier.padding({ bottom: 8 })
      }) : null,
      ctx.UI.Box({
        key: htmlKey + "_box",
        modifier: ctx.Modifier.fillMaxWidth().height(height),
        contentAlignment: "topStart"
      }, [
        ctx.UI.WebView({
          key: htmlKey + "_wv",
          modifier: ctx.Modifier.fillMaxSize(),
          width: ctx.Modifier.fillMaxWidth,
          height: height,
          html: wrappedHtml,
          baseUrl: data.baseUrl || "https://localhost/",
          javaScriptEnabled: data.javaScriptEnabled !== false,
          domStorageEnabled: data.domStorageEnabled !== false,
          supportZoom: data.supportZoom === true,
          nestedScrollInterop: true
        })
      ])
    ].filter(Boolean))
  ]);
}

// CommonJS 导出
exports.default = ServiceCardScreen;
exports.ServiceCardScreen = ServiceCardScreen;