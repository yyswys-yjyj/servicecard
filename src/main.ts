/// <reference path="../types/index.d.ts" />

// SPDX-FileCopyrightText: 2026 yyswys-yjyj serveryyswys contributors
// SPDX-License-Identifier: MIT

const serviceCardModule = require("./ui/servicecard.ui.js");
const ServiceCardScreen = serviceCardModule.default || serviceCardModule.ServiceCardScreen;

exports.registerToolPkg = function() {
  ToolPkg.registerXmlRenderPlugin({
    id: "servicecard_xml",
    tag: "servicecard",
    function: exports.onServiceCardRender,
  });

  return true;
};

exports.onServiceCardRender = function(event: any) {
  const payload = event.eventPayload || {};
  if (payload.tagName !== "servicecard") return null;

  const xmlContent = String(payload.xmlContent || "");

  if (xmlContent.indexOf("</servicecard>") < 0) {
    return { handled: true, text: "⏳ 卡片生成中..." };
  }

  let inner = xmlContent;
  const m = xmlContent.match(/<servicecard[^>]*>([\s\S]*?)<\/servicecard>/i);
  if (m) inner = m[1].trim();

  // 【修复 1】清洗 AI 可能生成的 Markdown 代码块
  inner = inner.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();

  let data: any = null;
  let parseError = "";
  try { 
    data = JSON.parse(inner); 
  } catch (e) { 
    parseError = String(e); 
  }

  if (parseError || !data) {
    return { handled: true, text: "(卡片解析失败) " + parseError };
  }

  const fp = "sc_" + exports.simpleHash(inner);
  const jsonStr = JSON.stringify(data);

  return {
    handled: true,
    composeDsl: {
      screen: ServiceCardScreen,
      state: { 
        _data: jsonStr, 
        _fingerprint: fp 
      },
      memo: { fingerprint: fp },
      // 【修复 2】把数据强塞进 moduleSpec，这是 v2 中最稳定的传参方式
      moduleSpec: { 
        id: "servicecard_" + fp, 
        runtime: "compose_dsl",
        _data: jsonStr 
      },
    },
  };
};

exports.simpleHash = function(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h).toString(16);
};