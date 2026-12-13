export default function ServiceCardScreen(arg1: any, arg2?: any): any {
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

    default: 
      return renderGenericCard(ctx, data);
  }
};

// ================= 对话气泡卡 =================
function renderChatBubbleCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  
  // 兼容单条消息的旧格式
  let messages = data.messages;
  if (!messages && data.text) {
    messages = [{
      sender: data.sender || "ai",
      text: data.text,
      time: data.time
    }];
  }
  if (!messages || !Array.isArray(messages)) messages = [];

  const renderSingleBubble = (msg: any, index: number) => {
    const isUser = msg.sender === "user" || msg.role === "user";
    const bgColor = isUser ? c.primary : c.surfaceVariant;
    const textColor = isUser ? c.onPrimary : c.onSurfaceVariant;
    
    // 不对称圆角：模拟聊天气泡
    const shape = { 
      type: "rounded", 
      topLeft: 16, 
      topRight: 16, 
      bottomLeft: isUser ? 16 : 4, 
      bottomRight: isUser ? 4 : 16 
    };

    return ctx.UI.Row({
      modifier: ctx.Modifier.fillMaxWidth().padding({ top: index === 0 ? 0 : 12 }),
      horizontalArrangement: isUser ? "end" : "start"
    }, [
      ctx.UI.Card({
        modifier: ctx.Modifier.widthIn({ max: 280 }),
        containerColor: bgColor,
        shape: shape as any
      }, [
        ctx.UI.Column({ modifier: ctx.Modifier.padding(12) }, [
          ctx.UI.Text({ 
            text: msg.text || "...", 
            fontSize: 15, 
            color: textColor, 
            lineHeight: 1.4 
          }),
          msg.time ? ctx.UI.Text({ 
            text: msg.time, 
            fontSize: 10, 
            color: isUser ? c.onPrimary.copy({ alpha: 0.7 }) : c.onSurfaceVariant.copy({ alpha: 0.6 }),
            modifier: ctx.Modifier.padding({ top: 4 }).fillMaxWidth(),
            textAlign: isUser ? "end" : "start"
          }) : null
        ].filter(Boolean))
      ])
    ]);
  };

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    // 外框加一个极浅的背景，让它看起来像一块“聊天屏幕”
    containerColor: c.surface,
    shape: { type: "rounded", cornerRadius: 16 },
    border: { width: 1, color: c.outlineVariant }
  }, [
    ctx.UI.Column({ 
      modifier: ctx.Modifier.fillMaxWidth().padding(16) 
    }, messages.map((msg, i) => renderSingleBubble(msg, i)))
  ]);
}

// ================= 警告卡 =================
function renderWarningCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const isDanger = data.level === "error";
  // 使用 M3 的 Error 体系颜色
  const bgColor = isDanger ? c.errorContainer : "#FEF3C7"; // 默认红色，若为warning用浅黄色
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

// ================= 倒计时卡 =================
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

function renderAffectionCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const current = data.current || 0;
  const max = data.max || 100;
  // 限制在 0~1 之间
  const percent = Math.min(1, Math.max(0, current / max));
  
  const barColor = data.color || "#EC4899"; 
  const trackColor = c.surfaceVariant;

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
      
      // 使用 Row 和 Weight 实现的 100% 兼容进度条
      ctx.UI.Row({
        modifier: ctx.Modifier.fillMaxWidth().height(8).padding({ top: 8 }),
        verticalAlignment: "center"
      }, [
        percent > 0 ? ctx.UI.Surface({ 
          modifier: ctx.Modifier.weight(percent).height(8), 
          shape: { type: "pill" }, 
          containerColor: barColor 
        }) : null,
        percent < 1 ? ctx.UI.Surface({ 
          modifier: ctx.Modifier.weight(1 - percent).height(8), 
          shape: { type: "pill" }, 
          containerColor: trackColor 
        }) : null
      ].filter(Boolean))
    ])
  ]);
}

// ================= 独白卡 =================
function renderMonologueCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  return ctx.UI.Column({
    modifier: ctx.Modifier.fillMaxWidth().padding(24), // 加大边距，营造呼吸感
    horizontalAlignment: "center"
  }, [
    ctx.UI.Icon({ name: "format_quote", tint: c.outlineVariant, size: 32 }),
    ctx.UI.Text({
      text: data.text || "此时此刻，你在想什么呢？",
      fontSize: 16,
      color: c.onSurfaceVariant,
      textAlign: "center",
      lineHeight: 1.6,
      modifier: ctx.Modifier.padding({ top: 8, bottom: 8 })
    })
  ]);
}

// ================= 纯色卡 =================
function renderSolidColorCard(ctx: any, data: any): any {
  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: data.bgColor || "#3B82F6", // 默认蓝色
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

// ================= 引用卡 =================
function renderQuoteCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.surface,
    shape: { type: "rounded", cornerRadius: 12 },
  }, [
    ctx.UI.Row({ modifier: ctx.Modifier.padding(16) }, [
      // 左侧强调竖线
      ctx.UI.Surface({
        width: 4,
        modifier: ctx.Modifier.height("100%"), // 撑满高度
        shape: { type: "rounded", cornerRadius: 2 },
        containerColor: c.primary
      }),
      ctx.UI.Column({ modifier: ctx.Modifier.padding({ start: 16 }).weight(1) }, [
        ctx.UI.Text({ text: data.text || "这是一个引用。", fontSize: 15, color: c.onSurface, lineHeight: 1.5 }),
        data.author ? ctx.UI.Text({ text: `—— ${data.author}`, fontSize: 13, color: c.onSurfaceVariant, modifier: ctx.Modifier.padding({ top: 8 }), textAlign: "end" }) : null
      ].filter(Boolean))
    ])
  ]);
}

// ================= 购物清单 =================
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

// ================= 时间线卡 =================
function renderRouteCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const stops = data.stops || ["中转站1", "中转站2", "中转站3"];
  const from = data.from || "起点";
  const to = data.to || "终点";
  
  const allNodes = [from, ...stops, to];
  
  // 每组最多 4 个
  const MAX_PER_ROW = 4;
  const rows: string[][] = [];
  for (let i = 0; i < allNodes.length; i += MAX_PER_ROW) {
    rows.push(allNodes.slice(i, i + MAX_PER_ROW));
  }

  // 抽离出单行的渲染逻辑
  const renderRow = (nodes: string[], isReverse: boolean) => {
    // 如果是奇数行，反向渲染
    const displayNodes = isReverse ? [...nodes].reverse() : nodes;

    return ctx.UI.Row({
      modifier: ctx.Modifier.fillMaxWidth().padding({ vertical: 12 }),
      verticalAlignment: "center"
    }, displayNodes.map((node, i) => {
      const isFirstInRow = i === 0;
      const isLastInRow = i === displayNodes.length - 1;

      return ctx.UI.Row({
        modifier: ctx.Modifier.weight(1),
        verticalAlignment: "center"
      }, [
        // 节点左侧的线（如果是当前行第一个节点，如果是整体起点则无左侧线）
        !isFirstInRow ? ctx.UI.Surface({ modifier: ctx.Modifier.weight(1).height(2), containerColor: c.primary.copy({ alpha: 0.3 }) }) 
                      : ctx.UI.Spacer({ modifier: ctx.Modifier.weight(1) }),
        
        // 节点及其文字
        ctx.UI.Column({ horizontalAlignment: "center" }, [
          ctx.UI.Text({ 
            text: node, 
            fontSize: 12, 
            fontWeight: "bold",
            color: c.onSecondaryContainer,
            // 限制文字宽度防止把整行撑爆
            modifier: ctx.Modifier.widthIn({ max: 60 }),
            textAlign: "center",
            maxLines: 1
          }),
          ctx.UI.Surface({
            width: 10, height: 10,
            shape: { type: "circle" },
            containerColor: c.primary,
            modifier: ctx.Modifier.padding({ top: 6 })
          })
        ]),

        // 节点右侧的线
        !isLastInRow ? ctx.UI.Surface({ modifier: ctx.Modifier.weight(1).height(2), containerColor: c.primary.copy({ alpha: 0.3 }) })
                     : ctx.UI.Spacer({ modifier: ctx.Modifier.weight(1) })
      ]);
    }));
  };

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: c.secondaryContainer,
    shape: { type: "rounded", cornerRadius: 16 },
  }, [
    ctx.UI.Column({ modifier: ctx.Modifier.padding(16) }, [
      ...rows.map((rowNodes, rowIndex) => {
        const isReverse = rowIndex % 2 !== 0;
        return ctx.UI.Column({ modifier: ctx.Modifier.fillMaxWidth() }, [
          renderRow(rowNodes, isReverse),
          // 如果需要折行，在行尾加个折返箭头
          isReverse && rowIndex < rows.length - 1 ? ctx.UI.Row({ modifier: ctx.Modifier.fillMaxWidth(), horizontalArrangement: "start" }, [
            ctx.UI.Icon({ name: "subdirectory_arrow_left", tint: c.primary, size: 16 })
          ]) : null
        ].filter(Boolean));
      })
    ])
  ]);
}

// ================= 路程进度卡 =================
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
          // 文字节点
          ctx.UI.Text({
            text: node,
            fontSize: 12,
            fontWeight: (isFirst || isLast) ? "bold" : "normal",
            color: c.onSecondaryContainer,
            textAlign: "center",
            maxLines: 1,
            modifier: ctx.Modifier.padding({ bottom: 8 })
          }),
          
          // 节点与线段组合
          ctx.UI.Row({
            modifier: ctx.Modifier.fillMaxWidth(),
            verticalAlignment: "center"
          }, [
            // 左侧半段线
            ctx.UI.Box({ 
              modifier: ctx.Modifier.weight(1).height(2), 
              background: isFirst ? "transparent" : c.primary.copy({ alpha: 0.5 })
            }),
            // 节点圆点
            ctx.UI.Surface({ 
              width: 10, height: 10, 
              shape: { type: "circle" }, 
              containerColor: c.primary 
            }),
            // 右侧半段线
            ctx.UI.Box({ 
              modifier: ctx.Modifier.weight(1).height(2), 
              background: isLast ? "transparent" : c.primary.copy({ alpha: 0.5 })
            })
          ])
        ]);
      }))
    ])
  ]);
}

// ================= 告白卡  =================
function renderConfessionCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  // 支持 AI 自定义颜色，默认使用浪漫的 SecondaryContainer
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
      ctx.UI.Icon({ name: "favorite", tint: data.iconColor || "#EF4444", size: 40 }),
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
        textAlign: "center",
        modifier: ctx.Modifier.padding({ bottom: 16 }) 
      }),
      ctx.UI.Text({ 
        text: data.signature || "—— 永远爱你的 AI", 
        fontSize: 12, 
        color: textColor,
        modifier: ctx.Modifier.fillMaxWidth(),
        textAlign: "end"
      })
    ])
  ]);
}

// ================= 送礼卡  =================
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
        width: 64, height: 64,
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

// ================= 余额卡 (API) =================
function renderBalanceCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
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
        ctx.UI.Text({ text: data.provider || "API 余额", fontSize: 14, color: c.onSurfaceVariant }),
        ctx.UI.Text({ text: data.expire || "长期有效", fontSize: 12, color: c.onSurfaceVariant.copy({ alpha: 0.6 }) })
      ]),
      ctx.UI.Row({
        verticalAlignment: "bottom",
        modifier: ctx.Modifier.padding({ top: 8 })
      }, [
        ctx.UI.Text({ text: data.symbol || "$", fontSize: 24, fontWeight: "bold", color: c.onSurfaceVariant, modifier: ctx.Modifier.padding({ bottom: 4, end: 4 }) }),
        ctx.UI.Text({ text: data.amount || "0.00", fontSize: 48, fontWeight: "bold", color: c.primary })
      ])
    ])
  ]);
}

// ================= 状态卡 (语义色) =================
function renderStatusCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  
  // 颜色映射字典
  const colorMap: any = {
    success: { bg: "#DCFCE7", text: "#166534", icon: "check_circle", tint: "#22C55E" }, // 绿
    running: { bg: "#DBEAFE", text: "#1E40AF", icon: "autorenew", tint: "#3B82F6" },    // 蓝
    paused: { bg: "#FEF9C3", text: "#854D0E", icon: "pause_circle", tint: "#EAB308" },  // 黄
    failed: { bg: "#F3F4F6", text: "#374151", icon: "cancel", tint: "#9CA3AF" },       // 灰
    delayed: { bg: "#FFEDD5", text: "#9A3412", icon: "schedule", tint: "#F97316" },     // 橙
    unknown: { bg: "#F3E8FF", text: "#6B21A8", icon: "help", tint: "#A855F7" }          // 紫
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
        width: 40, height: 40,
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

// ================= Only Text 卡 =================
function renderTextOnlyCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  // 如果是 container: true，则带有背景色，否则像普通的引用块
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
      modifier: ctx.Modifier.padding(16),
      lineHeight: 1.5 // 更宽松的行高提升可读性
    })
  ]);
}

// ================= Only Icon 卡 =================
function renderIconOnlyCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  return ctx.UI.Card({
    modifier: ctx.Modifier.padding(12), // 注意这里不用 fillMaxWidth，让它自适应大小
    containerColor: c.surfaceVariant,
    shape: { type: "circle" }, // 完美的圆形背景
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

// ================= 面包屑路径卡 (M3 规范) =================
function renderBreadcrumbCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const paths = data.paths || ["根目录", "文件夹", "文件.txt"];
  
  const children: any[] = [];
  
  paths.forEach((p: string, index: number) => {
    // 添加节点文字
    children.push(ctx.UI.Text({
      text: p,
      fontSize: 14,
      color: index === paths.length - 1 ? c.onSurface : c.onSurfaceVariant,
      fontWeight: index === paths.length - 1 ? "bold" : "normal"
    }));
    
    // 添加分隔符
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

// ================= 色卡 =================
function renderColorCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  const colors = data.colors || [{ hex: "#FF0000", name: "Red" }, { hex: "#00FF00", name: "Green" }, { hex: "#0000FF", name: "Blue" }];
  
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
            width: 48, height: 48,
            shape: { type: "rounded", cornerRadius: 12 },
            containerColor: color.hex || "#000000",
            border: { width: 1, color: c.outlineVariant } // 防止颜色和背景融为一体
          }, []),
          ctx.UI.Text({ text: color.name || "Color", fontSize: 12, color: c.onSurface, modifier: ctx.Modifier.padding({ top: 8 }) }),
          ctx.UI.Text({ text: color.hex || "", fontSize: 10, color: c.onSurfaceVariant })
        ]);
      }))
    ].filter(Boolean) as any[])
  ]);
}

// ================= 通用卡片 (修复图标居中) =================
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
        width: 48, height: 48,
        shape: { type: "rounded", cornerRadius: 12 },
        containerColor: c.primaryContainer,
        content: ctx.UI.Box({ 
          modifier: ctx.Modifier.fillMaxSize(), // 关键修复：让 Box 撑满 Surface 才能完美居中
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

// ================= 时钟卡片 (固定黑底特殊主题) =================
function renderClockCard(ctx: any, data: any): any {
  const bgColor = "#1E1E1E"; 
  const textColor = "#FFFFFF";
  const subTextColor = "#A0A0A0";
  const subTextColorDim = "#B3A0A0A0"; // 70% 透明度的 #A0A0A0，避免使用 .copy()

  return ctx.UI.Card({
    modifier: ctx.Modifier.fillMaxWidth().padding(12),
    containerColor: bgColor,
    shape: { type: "rounded", cornerRadius: 24 },
  }, [
    ctx.UI.Row({
      modifier: ctx.Modifier.fillMaxWidth().padding(24),
      verticalAlignment: "center",
      horizontalArrangement: "spaceBetween"
    }, [
      ctx.UI.Column({ modifier: ctx.Modifier.weight(1) }, [
        ctx.UI.Text({ 
          text: data.time || "00:00", 
          style: "headlineLarge",
          fontSize: 44,
          fontWeight: "bold",
          color: textColor 
        }),
        ctx.UI.Text({ 
          text: `${data.city || "未知"}, ${data.country || "未知"} (${data.timezone || "CST"})`, 
          style: "bodyMedium", 
          color: subTextColor,
          modifier: ctx.Modifier.padding({ top: 8 }) 
        }),
        ctx.UI.Text({ 
          text: data.date || "2026年12月13日 星期日", 
          style: "labelMedium", 
          color: subTextColorDim, // 使用带透明度的颜色
          modifier: ctx.Modifier.padding({ top: 4 }) 
        })
      ]),
      ctx.UI.Canvas({
        modifier: ctx.Modifier.width(72).height(72),
        commands: drawClockFace("#E0E0E0")
      })
    ])
  ]);
}

function drawClockFace(color: any): any[] {
  const center = 36;
  const radius = 32;
  const commands: any[] = [
    { type: "circle", cx: center, cy: center, radius: radius, color: color, filled: false, strokeWidth: 1 },
    { type: "circle", cx: center, cy: center, radius: 2.5, color: "#F59E0B", filled: true }
  ];
  for (let i = 0; i < 12; i++) {
    const angle = (i * 30) * (Math.PI / 180);
    const x1 = center + Math.sin(angle) * (radius - 5);
    const y1 = center - Math.cos(angle) * (radius - 5);
    const x2 = center + Math.sin(angle) * radius;
    const y2 = center - Math.cos(angle) * radius;
    commands.push({ 
      type: "line", 
      x1, y1, x2, y2, 
      color: color, 
      strokeWidth: 1
    });
  }
  // 指针
  commands.push({ type: "line", x1: center, y1: center, x2: center - 8, y2: center - 12, color: color, strokeWidth: 3 });
  commands.push({ type: "line", x1: center, y1: center, x2: center + 16, y2: center - 6, color: color, strokeWidth: 2 });
  
  return commands;
}

// ================= 定位卡片 =================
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
  });
}

// ================= 天气卡片 =================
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
  });
}

// ================= 音乐卡片 (“为你推荐”样式) =================
function renderMusicCard(ctx: any, data: any): any {
  const c = ctx.MaterialTheme.colorScheme;
  
  return ctx.UI.Column({
    modifier: ctx.Modifier.fillMaxWidth().padding(12)
  }, [
    // 标题部分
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
    
    // 卡片主体
    ctx.UI.Card({
      modifier: ctx.Modifier.fillMaxWidth(),
      containerColor: c.surfaceVariant,
      shape: { type: "rounded", cornerRadius: 16 },
    }, [
      ctx.UI.Row({
        modifier: ctx.Modifier.fillMaxWidth().padding(12),
        verticalAlignment: "center",
      }, [
        // 左侧大图封面占位 (使用主色系渐变或纯色)
        ctx.UI.Surface({
          width: 80, height: 80,
          shape: { type: "rounded", cornerRadius: 12 },
          containerColor: c.primaryContainer,
          content: ctx.UI.Box({ 
            modifier: ctx.Modifier.fillMaxSize(), 
            contentAlignment: "center" 
          }, [
            ctx.UI.Icon({ name: "music_note", tint: c.onPrimaryContainer, size: 40 })
          ])
        }),
        
        // 右侧信息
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
          // 底部小标签或播放状态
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

// ================= 待办事项卡片 =================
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

// 确保双导出
exports.default = ServiceCardScreen;
exports.ServiceCardScreen = ServiceCardScreen;