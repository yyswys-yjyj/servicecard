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
    case "generic": 
    default: 
      return renderGenericCard(ctx, data);
  }
};

// ================= 1. 通用卡片 (修复图标居中) =================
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

// ================= 2. 时钟卡片 (固定黑底特殊主题) =================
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
          fontWeight: "normal", 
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
  });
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
  });
}

// ================= 5. 音乐卡片 (“为你推荐”样式) =================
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

// ================= 6. 待办事项卡片 =================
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