/* METADATA
{
  "name": "notice",
  "display_name": {
    "zh": "服务卡片用法",
    "en": "Service Card Usage"
  },
  "description": {
    "zh": "在回复中输出 <servicecard> 标签即可生成精美的 Material 3 服务卡片。系统会自动解析闭合的 JSON 数据并渲染。请严格遵循以下格式规范。\n\n⚠️【重要规则】\n1. 必须直接输出 <servicecard> 标签，不要包裹在 ```xml 或 ```json 代码块中。\n2. 标签内必须是合法的单行或多行 JSON 字符串。\n3. 必须包含完整的闭合标签 </servicecard>。\n\n📌【卡片类型与 JSON 结构】\n通过 JSON 中的 \"type\" 字段区分：\n\n1. 通用卡片 (generic) - 展示任意信息，自动适配深/浅色主题\n字段：type, title(必填), subtitle(选填), icon(选填, Material图标名), content(选填, 支持\\n换行)\n示例：\n<servicecard>\n{\n  \"type\": \"generic\",\n  \"title\": \"服务器状态\",\n  \"subtitle\": \"核心节点\",\n  \"icon\": \"dns\",\n  \"content\": \"CPU 占用: 12%\\n内存: 3.2 GB\\n运行状态: 正常\"\n}\n</servicecard>\n\n2. 时钟卡片 (clock) - 固定深色主题\n字段：type, time(必填, HH:mm), city(必填), country(选填), timezone(选填), date(必填)\n示例：\n<servicecard>\n{\n  \"type\": \"clock\",\n  \"time\": \"23:45\",\n  \"city\": \"成都\",\n  \"country\": \"中国\",\n  \"timezone\": \"CST\",\n  \"date\": \"2026年12月13日 星期日\"\n}\n</servicecard>\n\n3. 定位卡片 (location) - 展示地理位置\n字段：type, city(必填), address(必填), lat(选填, 数字), lng(选填, 数字)\n示例：\n<servicecard>\n{\n  \"type\": \"location\",\n  \"city\": \"杭州市\",\n  \"address\": \"浙江省杭州市西湖区文三路\",\n  \"lat\": 30.2741,\n  \"lng\": 120.1551\n}\n</servicecard>\n\n4. 天气卡片 (weather) - 展示天气信息\n字段：type, city(必填), temp(必填, 纯数字字符串), condition(必填, 如\"晴转多云\"), icon(选填, 默认wb_sunny), high(选填), low(选填)\n示例：\n<servicecard>\n{\n  \"type\": \"weather\",\n  \"city\": \"北京市\",\n  \"temp\": \"24\",\n  \"condition\": \"晴转多云\",\n  \"icon\": \"wb_cloudy\",\n  \"high\": \"28\",\n  \"low\": \"16\"\n}\n</servicecard>\n\n5. 音乐卡片 (music) - 为你推荐样式\n字段：type, title(必填), artist(必填), isPlaying(布尔值, 必填)\n示例：\n<servicecard>\n{\n  \"type\": \"music\",\n  \"title\": \"反方向的钟\",\n  \"artist\": \"周杰伦\",\n  \"isPlaying\": true\n}\n</servicecard>\n\n6. 待办卡片 (todo) - 任务列表\n字段：type, title(必填), items(必填数组, 每项含 text 和 done 布尔值)\n示例：\n<servicecard>\n{\n  \"type\": \"todo\",\n  \"title\": \"今日开发任务\",\n  \"items\": [\n    {\"text\": \"重构 Material 3 样式\", \"done\": true},\n    {\"text\": \"测试 XML 渲染\", \"done\": true},\n    {\"text\": \"发布到插件市场\", \"done\": false}\n  ]\n}\n</servicecard>\n\n💡【常用 Material 图标推荐】\ndns, favorite, warning, code, settings, security, star, info, home, search, check_circle, music_note, wb_sunny",
    "en": "Output <servicecard> tag to generate beautiful Material 3 service cards. Strictly follow the formats below.\n\n⚠️ [IMPORTANT RULES]\n1. Output the <servicecard> tag directly. DO NOT wrap in ```xml or ```json.\n2. Content must be valid JSON.\n3. Tag must be fully closed </servicecard>.\n\n📌 [TYPES & SCHEMAS]\n1. generic: type, title(req), subtitle(opt), icon(opt), content(opt, supports \\n)\n2. clock: type, time(req), city(req), country(opt), timezone(opt), date(req)\n3. location: type, city(req), address(req), lat(opt), lng(opt)\n4. weather: type, city(req), temp(req), condition(req), icon(opt), high(opt), low(opt)\n5. music: type, title(req), artist(req), isPlaying(req)\n6. todo: type, title(req), items(req array of {text, done})\n\n💡 [Common Icons]\ndns, favorite, warning, code, settings, star, info, music_note, wb_sunny"
  },
  "category": "Utility",
  "tools": [
    {
      "name": "servicecard_notice",
      "description": {
        "zh": "请不要调用此工具。直接在回复中输出 <servicecard> 标签即可渲染卡片。具体格式示例见子包描述。",
        "en": "Do not call this tool. Output <servicecard> tag in your reply to render cards. See subpackage description for formats."
      },
      "parameters": []
    }
  ]
}
*/

// 声明 Operit 运行时注入的全局变量，防止 TS 报错
declare const exports: Record<string, any>;
declare function complete(result: any): void;

const NoticeScript = (function () {
  async function wrap(func: Function, params: any) {
    try {
      const result = await func(params);
      complete(result);
    } catch (error: any) {
      complete({ success: false, message: "执行失败: " + error.message });
    }
  }

  function servicecard_notice(params: any) {
    return { 
      success: false, 
      message: "418 I'm a teapot。请勿调用此工具！直接在回复中输出 <servicecard> 合法的 JSON 标签即可。" 
    };
  }

  return {
    servicecard_notice: (params: any) => wrap(servicecard_notice, params),
  };
})();

exports.servicecard_notice = NoticeScript.servicecard_notice;