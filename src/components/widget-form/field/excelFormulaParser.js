/**
 * 增强版Excel公式解析器，支持循环函数和公共变量
 */
class ExcelFormulaParser {
  /**
   * 构造函数
   * @param {Object} publicVars - 公共变量映射 {变量名: 值}
   */
  constructor(publicVars = {}) {
    this.publicVars = publicVars
    this.functions = {
      // 逻辑函数
      'IF': this._parseIf,
      'AND': this._parseAnd,
      'OR': this._parseOr,
      'NOT': this._parseNot,
      'XOR': this._parseXor,

      // 比较函数
      'EQ': this._parseEq,
      'NE': this._parseNe,
      'GT': this._parseGt,
      'GE': this._parseGe,
      'LT': this._parseLt,
      'LE': this._parseLe,

      // 数学函数
      'ADD': this._parseAdd,
      'SUB': this._parseSub,
      'MUL': this._parseMul,
      'DIV': this._parseDiv,
      'MOD': this._parseMod,
      'POW': this._parsePow,

      // 循环函数
      'SUM': this._parseSum,
      'PRODUCT': this._parseProduct,
      'COUNT': this._parseCount,
      'AVERAGE': this._parseAverage,
      'MIN': this._parseMin,
      'MAX': this._parseMax,

      // 日期函数
      'DATE': this._parseDate,
      'DATEDIFF': this._parseDateDiff,
      'DAY': this._parseDay,
      'MONTH': this._parseMonth,
      'YEAR': this._parseYear,

      // 文本函数
      'CONCAT': this._parseConcat,
      'LEN': this._parseLen,
      'LEFT': this._parseLeft,
      'RIGHT': this._parseRight,

      // 数组函数
      'MAP': this._parseMap,
      'FILTER': this._parseFilter,
      'REDUCE': this._parseReduce,
      'ARRAY': this._parseArray
    }
  }

  /**
   * 解析Excel公式（直接返回计算结果）
   * @param {string} formula - Excel风格公式
   * @returns {*} 计算结果
   */
  parse(formula) {
    // 替换字段名为变量访问
    let jsCode = formula
    const fieldPattern = /{([^{}]+)}/g
    let match

    while ((match = fieldPattern.exec(formula)) !== null) {
      const fieldName = match[1]
      // 检查字段是否在公共变量中定义
      if (!(fieldName in this.publicVars)) {
        throw new Error(`未定义变量: ${fieldName}`)
      }
      jsCode = jsCode.replace(
        new RegExp(`{${fieldName}}`, 'g'),
        `this.publicVars['${fieldName}']`
      )
    }

    // 解析Excel函数
    jsCode = this._parseFunctions(jsCode)

    console.log('jsCode :>> ', jsCode)
    console.log('this.publicVars :>> ', this.publicVars)

    // 创建执行函数并返回结果
    try {
      const func = new Function(`
        "use strict";
        return ${jsCode};
      `).bind({ publicVars: this.publicVars })

      return func()
    } catch (error) {
      throw new Error(`公式执行错误: ${error.message}\n公式: ${formula}`)
    }
  }

  /**
   * 添加或更新公共变量
   * @param {string} name - 变量名
   * @param {*} value - 变量值
   */
  setPublicVar(name, value) {
    this.publicVars[name] = value
  }

  /**
   * 批量设置公共变量
   * @param {Object} vars - 变量对象 {变量名: 值}
   */
  setPublicVars(vars) {
    this.publicVars = { ...this.publicVars, ...vars }
  }

  // 私有方法 =======================================================

  /**
   * 提取公式中的字段名
   * @private
   */
  _extractFields(formula) {
    const fields = new Set()
    const pattern = /{([^{}]+)}/g
    let match
    while ((match = pattern.exec(formula)) !== null) {
      fields.add(match[1])
    }
    return Array.from(fields)
  }

  /**
   * 递归解析函数调用（支持多层嵌套）
   * @private
   */
  _parseFunctions(expression) {
    // 按函数名长度降序排序（避免短名前缀误匹配）
    const funcNames = Object.keys(this.functions).sort((a, b) => b.length - a.length)
    let output = ''
    let index = 0
    const n = expression.length

    while (index < n) {
      let found = false

      // 尝试匹配所有已知函数
      for (const funcName of funcNames) {
        if (expression.startsWith(funcName, index)) {
          // 检查函数名边界（前无字母数字，后接括号）
          const prevChar = index > 0 ? expression[index - 1] : ''
          const nextCharIndex = index + funcName.length
          const nextChar = nextCharIndex < n ? expression[nextCharIndex] : ''

          if (
            (!/[A-Za-z0-9_]/.test(prevChar)) && // 确保不是子字符串
            (nextChar === '(' || /[\s]/.test(nextChar)) // 允许函数名后接空格
          ) {
            // 跳过函数名后的空格
            let parenIndex = nextCharIndex
            while (parenIndex < n && expression[parenIndex] === ' ') {
              parenIndex++
            }

            if (parenIndex < n && expression[parenIndex] === '(') {
              found = true
              // 提取函数参数部分
              const [argsStr, newIndex] = this._extractArguments(expression, parenIndex)
              // 递归解析参数
              const parsedArgs = this._parseArguments(argsStr).map(arg =>
                this._parseFunctions(arg.trim())
              )
              // 生成函数代码并添加到输出
              output += this.functions[funcName](parsedArgs)
              index = newIndex // 更新解析位置
              break
            }
          }
        }
      }

      if (!found) {
        // 未匹配到函数，直接复制字符
        output += expression[index]
        index++
      }
    }

    return output
  }

  /**
   * 提取函数参数（带括号匹配）
   * @private
   */
  _extractArguments(expression, startIndex) {
    let depth = 1
    let i = startIndex + 1
    const n = expression.length

    while (i < n && depth > 0) {
      switch (expression[i]) {
        case '(':
          depth++
          break
        case ')':
          depth--
          break
        case '"': // 跳过字符串内容
          i++
          while (i < n && expression[i] !== '"') {
            if (expression[i] === '\\') i++ // 处理转义字符
            i++
          }
          break
      }
      i++
    }

    if (depth !== 0) {
      throw new Error(`括号不匹配: ${expression.substring(startIndex)}`)
    }

    // 返回参数内容(不含外层括号)和结束位置
    return [
      expression.substring(startIndex + 1, i - 1),
      i
    ]
  }

  /**
   * 解析函数参数
   * @private
   */
  _parseArguments(argsStr) {
    const args = []
    let current = ''
    let depth = 0

    for (let i = 0; i < argsStr.length; i++) {
      const char = argsStr[i]

      if (char === '(') depth++
      if (char === ')') depth--

      if (char === ',' && depth === 0) {
        args.push(current)
        current = ''
      } else {
        current += char
      }
    }

    if (current) args.push(current)
    return args
  }

  // 函数解析器实现 =================================================

  // 逻辑函数
  _parseIf(args) {
    return `(${args[0]} ? ${args[1]} : ${args[2]})`
  }

  _parseAnd(args) {
    return `(${args.join(' && ')})`
  }

  _parseOr(args) {
    return `(${args.join(' || ')})`
  }

  _parseNot(args) {
    return `(!${args[0]})`
  }

  _parseXor(args) {
    return `((${args[0]} && !${args[1]}) || (!${args[0]} && ${args[1]}))`
  }

  // 比较函数
  _parseEq(args) {
    return `(${args[0]} === ${args[1]})`
  }

  _parseNe(args) {
    return `(${args[0]} !== ${args[1]})`
  }

  _parseGt(args) {
    return `(${args[0]} > ${args[1]})`
  }

  _parseGe(args) {
    return `(${args[0]} >= ${args[1]})`
  }

  _parseLt(args) {
    return `(${args[0]} < ${args[1]})`
  }

  _parseLe(args) {
    return `(${args[0]} <= ${args[1]})`
  }

  // 数学函数
  _parseAdd(args) {
    return `(${args.join(' + ')})`
  }

  _parseSub(args) {
    return `(${args.join(' - ')})`
  }

  _parseMul(args) {
    return `(${args.join(' * ')})`
  }

  _parseDiv(args) {
    return `(${args[0]} / ${args[1]})`
  }

  _parseMod(args) {
    return `(${args[0]} % ${args[1]})`
  }

  _parsePow(args) {
    return `(Math.pow(${args[0]}, ${args[1]}))`
  }

  // 循环函数
  _parseSum(args) {
    return `([${args.join(',')}].reduce((a, b) => a + b, 0))`
  }

  _parseProduct(args) {
    return `([${args.join(',')}].reduce((a, b) => a * b, 1))`
  }

  _parseCount(args) {
    return `([${args.join(',')}].length)`
  }

  _parseAverage(args) {
    return `(() => { const arr = [${args.join(',')}]; ` +
           `return arr.reduce((a, b) => a + b, 0) / arr.length; })()`
  }

  _parseMin(args) {
    return `(Math.min(...[${args.join(',')}]))`
  }

  _parseMax(args) {
    return `(Math.max(...[${args.join(',')}]))`
  }

  // 日期函数
  _parseDate(args) {
    return `(new Date(${args[0]}, ${args[1]}-1, ${args[2]}))`
  }

  _parseDateDiff(args) {
    return `((new Date(${args[0]}) - new Date(${args[1]})) / (1000 * 60 * 60 * 24)`
  }

  _parseDay(args) {
    return `(new Date(${args[0]}).getDate())`
  }

  _parseMonth(args) {
    return `(new Date(${args[0]}).getMonth() + 1)`
  }

  _parseYear(args) {
    return `(new Date(${args[0]}).getFullYear())`
  }

  // 文本函数
  _parseConcat(args) {
    return `([${args.join(',')}].join(''))`
  }

  _parseLen(args) {
    return `(String(${args[0]}).length)`
  }

  _parseLeft(args) {
    return `(String(${args[0]}).substring(0, ${args[1]}))`
  }

  _parseRight(args) {
    return `(() => { const str = String(${args[0]}); ` +
           `return str.substring(str.length - ${args[1]})) })()`
  }

  // 数组函数
  _parseMap(args) {
    return `([${args[0]}].map(item => ${args[1]}))`
  }

  _parseFilter(args) {
    return `([${args[0]}].filter(item => ${args[1]}))`
  }

  _parseReduce(args) {
    return `([${args[0]}].reduce((${args[1]}, ${args[2]}) => ${args[3]}, ${args[4] || '0'}))`
  }

  // ARRAY函数
  _parseArray(args) {
    if (args.length === 1) {
      // ARRAY(5) -> 创建长度为5的数组
      return `Array.from({length: ${args[0]}}).map((_, i) => i)`
    } else if (args.length === 2) {
      // ARRAY(start, end) -> 创建从start到end的序列
      return `Array.from({length: ${args[1]} - ${args[0]} + 1}, (_, i) => ${args[0]} + i)`
    } else if (args.length === 3) {
      // ARRAY(start, end, step) -> 创建带步长的序列
      return `(() => {
        const result = [];
        for (let i = ${args[0]}; i <= ${args[1]}; i += ${args[2]}) {
          result.push(i);
        }
        return result;
      })()`
    } else if (args.length === 4 && args[3].includes('=>')) {
      // ARRAY(length, mapperFunction) -> 使用函数创建数组
      const mapper = args[3].replace('_', 'i')
      return `Array.from({length: ${args[0]}}).map((_, i) => ${mapper})`
    }
    throw new Error(`无效的ARRAY参数: ${args.join(', ')}`)
  }
}

const ExcelFields = ['input', 'number', 'textarea', 'date', 'select', 'computedays', 'amount']

/**
 * 判断对象中是否存在空值
 * @param {*} obj
 * @returns 返回布尔值
 */
function hasEmptyValue(obj) {
  // 遍历对象的所有值
  return Object.values(obj).some(value => {
    // 检查值是否为 null 或 undefined
    if (value == null) return true

    // 检查值是否为字符串（包括空白字符串）
    if (typeof value === 'string') {
      return value.trim() === ''
    }
    return false
  })
}

/**
 * Excel公式计算服务
 */
class ExcelFormulaParserService {
  /**
   * 构造函数
   * @param {Object} config - 配置信息
   */
  constructor(config) {
    this.parser = new ExcelFormulaParser(config.publicVars)
    this.formula = config.formula
  }

  /**
   * 计算并返回结果
   */
  parse(widgetList, formData) {
    if (Array.isArray(widgetList)) {
      const widget = widgetList.filter(x => ExcelFields.includes(x.type)).map(x => {
        return {
          label: 'DATA.' + x.options.label,
          value: x.options.name
        }
      })

      console.log('this.parser :>> ', this.parser)

      // 使用 reduce 方法转换数组
      const fieldVars = widget.filter(x => this.formula.includes(x.label)).reduce((obj, item) => {
        obj[item.label] = formData[item.value] // 动态设置键值对
        return obj
      }, {})
      this.parser.setPublicVars(fieldVars)
      if (!hasEmptyValue(fieldVars)) {
        return this.parser.parse(this.formula)
      }
    }
    return ''
  }
}

export { ExcelFormulaParserService }

// /**
//  * 退餐费计算服务（完全通过公式计算）
//  */
// class MealRefundService {
//   /**
//    * 构造函数
//    * @param {Object} config - 配置信息
//    */
//   constructor(config) {
//     this.parser = new ExcelFormulaParser(config.publicVars)
//     this.config = config
//   }

//   /**
//    * 计算退餐费（完全通过公式计算）
//    * @param {Date} startDate - 请假开始日期
//    * @param {Date} endDate - 请假结束日期
//    * @returns {number} 退餐费总额
//    */
//   calculateRefund(startDate, endDate) {
//     // 更新公共变量中的日期
//     this.parser.setPublicVars({
//       '请假开始日期': new Date(startDate),
//       '请假结束日期': new Date(endDate)
//     })

//     // 计算并返回结果
//     return this.parser.parse(this.config.refundFormula)
//   }
// }

// 使用示例 =================================================================

// 1. 配置公共变量和公式
// const CONFIG = {
//   // 公共变量定义
//   publicVars: {
//     // 餐段配置
//     '早餐时段': [7, 9], // 7:00-9:00
//     '午餐时段': [11, 13], // 11:00-13:00
//     '晚餐时段': [17, 19], // 17:00-19:00
//     '早餐价格': 5.00,
//     '午餐价格': 10.00,
//     '晚餐价格': 15.00,

//     // 辅助函数
//     '创建日期': (date, hours) => {
//       const d = new Date(date)
//       d.setHours(hours, 0, 0, 0)
//       return d
//     },

//     // 日期差计算（天数）
//     '日期差': (date1, date2) => {
//       return Math.ceil(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24))
//     },

//     // 是否在请假期间
//     '在请假期间': (time) => {
//       return time >= this.publicVars['请假开始日期'] &&
//              time <= this.publicVars['请假结束日期']
//     }
//   },

//   // 退餐费计算公式（完全通过公共变量计算）
//   refundFormula: `
//     SUM(
//       MAP(
//         // 生成日期范围
//         ARRAY({日期差}({请假开始日期}, {请假结束日期}) + 1,
//               (_, i) => new Date(
//                 {请假开始日期}.getFullYear(),
//                 {请假开始日期}.getMonth(),
//                 {请假开始日期}.getDate() + i
//               )),

//         // 每天计算三餐
//         date => SUM(
//           // 早餐
//           IF(
//             {在请假期间}({创建日期}(date, {早餐时段}[0])),
//             {早餐价格},
//             0
//           ),

//           // 午餐
//           IF(
//             {在请假期间}({创建日期}(date, {午餐时段}[0])),
//             {午餐价格},
//             0
//           ),

//           // 晚餐
//           IF(
//             {在请假期间}({创建日期}(date, {晚餐时段}[0])),
//             {晚餐价格},
//             0
//           )
//         )
//       )
//     )
//   `
// }

// 2. 创建服务实例
// const refundService = new MealRefundService(CONFIG)

// 3. 学生请假时间段
// const leaveStart = new Date('2025-08-10 08:00:00')
// const leaveEnd = new Date('2025-08-12 14:00:00')

// 4. 计算退餐费（完全通过公式）
// const refund = refundService.calculateRefund(leaveStart, leaveEnd)
// console.log(`应退餐费总额: ¥${refund.toFixed(2)}`)

// 周末特殊处理
// const refundFormula = `
//   SUM(
//     MAP(
//       ARRAY({日期差}({请假开始日期}, {请假结束日期}) + 1,
//             (_, i) => new Date(
//               {请假开始日期}.getFullYear(),
//               {请假开始日期}.getMonth(),
//               {请假开始日期}.getDate() + i
//             )),

//       date => {
//         const isWeekend = date.getDay() === 0 || date.getDay() === 6;
//         const multiplier = isWeekend ? 1.5 : 1;

//         return SUM(
//           IF({在请假期间}({创建日期}(date, {早餐时段}[0])),
//               {早餐价格} * multiplier, 0),

//           IF({在请假期间}({创建日期}(date, {午餐时段}[0])),
//               {午餐价格} * multiplier, 0),

//           IF({在请假期间}({创建日期}(date, {晚餐时段}[0])),
//               {晚餐价格} * multiplier, 0)
//         );
//       }
//     )
//   )
// `
// 部分时段退款
// const refundFormula2 = `
//   SUM(
//     MAP(
//       // 生成所有餐段时间点
//       [
//         ...MAP(ARRAY(...), date => ({创建日期}(date, {早餐时段}[0]))),
//         ...MAP(ARRAY(...), date => ({创建日期}(date, {午餐时段}[0]))),
//         ...MAP(ARRAY(...), date => ({创建日期}(date, {晚餐时段}[0])))
//       ],

//       // 计算每个餐段的退款比例
//       mealTime => {
//         const inRange = mealTime >= {请假开始日期} &&
//                        mealTime <= {请假结束日期};

//         // 如果完全在请假期间，100%退款
//         if (inRange) {
//           // 根据时间判断餐段类型
//           const hour = mealTime.getHours();

//           return hour >= {早餐时段}[0] && hour < {早餐时段}[1] ? {早餐价格} :
//                  hour >= {午餐时段}[0] && hour < {午餐时段}[1] ? {午餐价格} :
//                  {晚餐价格};
//         }
//         return 0;
//       }
//     )
//   )
// `
