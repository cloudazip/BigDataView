# 库存预览表格组件 - 表头固定表体自动滚动

## 概述

本组件实现了一个表头固定、表体自动滚动的库存预览表格，解决了整个 table-container 滚动导致表头跟随移动的问题。

## 问题描述

**原问题：**
- 整个 table-container 滚动，导致表头也随之移动
- 无法实现表头固定在顶部的效果

**需求：**
- 表头（thead）保持在顶部，不随滚动移动
- 表体（tbody）内容自动滚动循环
- 保持现有的每 40ms 滚动 1px 的速度设置

## 解决方案

### 核心思路

1. **分离表头和表体**：将 thead 和 tbody 放入不同的容器
2. **固定表头**：表头容器不滚动，始终可见
3. **滚动表体**：仅对 tbody 容器设置 overflow-y: auto 和固定高度
4. **统一列宽**：使用 table-layout: fixed 确保两个表格的列宽一致
5. **自动滚动**：使用 setInterval 每 40ms 滚动 1px，到底部后重置

### 关键技术点

#### 1. HTML 结构

```html
<div class="inventory-table-container">
    <!-- 固定表头容器 -->
    <div class="table-header-container">
        <table class="inventory-table">
            <thead>
                <tr>
                    <th>列1</th>
                    <th>列2</th>
                    <!-- 更多列 -->
                </tr>
            </thead>
        </table>
    </div>
    
    <!-- 可滚动表体容器 -->
    <div class="table-body-container" id="tbodyContainer">
        <table class="inventory-table">
            <tbody>
                <!-- 数据行 -->
            </tbody>
        </table>
    </div>
</div>
```

#### 2. CSS 样式关键点

```css
/* 表格使用固定布局，确保列宽稳定 */
.inventory-table {
    width: 100%;
    table-layout: fixed;  /* 关键 */
    border-collapse: separate;
    border-spacing: 0;
}

/* 表头容器固定 */
.table-header-container {
    position: relative;
    width: 100%;
    z-index: 10;
    background-color: #0f3460;
}

/* 表体容器可滚动 */
.table-body-container {
    position: relative;
    width: 100%;
    height: 500px;          /* 固定高度 */
    overflow-y: auto;       /* 允许垂直滚动 */
    overflow-x: hidden;     /* 隐藏水平滚动 */
}

/* 定义各列宽度（表头和表体必须一致） */
.col-id { width: 10%; }
.col-name { width: 25%; }
.col-category { width: 15%; }
.col-quantity { width: 15%; }
.col-price { width: 15%; }
.col-status { width: 20%; }
```

#### 3. JavaScript 滚动逻辑

```javascript
function start() {
    var container = document.getElementById('tbodyContainer');
    
    // 每 40ms 滚动 1px
    scrollInterval = setInterval(function() {
        container.scrollTop += 1;
        
        // 滚动到底部时重置到顶部，实现循环滚动
        if (container.scrollTop >= container.scrollHeight - container.clientHeight) {
            container.scrollTop = 0;
        }
    }, 40);
}
```

## 文件说明

### 示例文件

1. **inventory-preview-demo.html**
   - 完整的一体化示例页面
   - 包含所有 HTML、CSS、JavaScript 代码
   - 适合快速预览和测试

2. **inventory-preview-component.html**
   - 组件化的实现
   - 分离了 HTML、CSS、JavaScript
   - 适合集成到现有项目

3. **inventory-preview.css**
   - 组件样式文件
   - 包含完整的响应式设计
   - 支持自定义主题

4. **inventory-preview.js**
   - 组件逻辑文件
   - 提供完整的 API 接口
   - 支持自定义数据和配置

## 使用方法

### 方法一：直接使用示例文件

```html
<!-- 在浏览器中打开 -->
<file:///path/to/inventory-preview-demo.html>
```

### 方法二：集成到项目

```html
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="inventory-preview.css">
</head>
<body>
    <div class="inventory-table-container">
        <div class="table-header-container">
            <table class="inventory-table">
                <thead>
                    <tr>
                        <th class="col-id">编号</th>
                        <th class="col-name">商品名称</th>
                        <!-- 更多列 -->
                    </tr>
                </thead>
            </table>
        </div>
        
        <div class="table-body-container" id="inventoryTableBody">
            <table class="inventory-table">
                <tbody id="dataRows">
                    <!-- 数据行 -->
                </tbody>
            </table>
        </div>
    </div>
    
    <script src="inventory-preview.js"></script>
    <script>
        // 初始化组件
        InventoryPreview.init('#inventoryTableBody');
        
        // 开始滚动
        InventoryPreview.start();
    </script>
</body>
</html>
```

### 方法三：自定义数据

```javascript
// 加载自定义数据
var customData = [
    {
        name: '商品A',
        category: '类别1',
        quantity: 150,
        price: '99.00',
        status: '库存充足',
        statusClass: 'status-in-stock'
    },
    // 更多数据...
];

InventoryPreview.init('#inventoryTableBody');
InventoryPreview.loadData(customData);
InventoryPreview.start();
```

## API 文档

### InventoryPreview.init(containerSelector, options)

初始化组件

**参数：**
- `containerSelector` (string): 表体容器的选择器
- `options` (object, 可选): 配置选项
  - `scrollSpeed` (number): 滚动间隔（毫秒），默认 40
  - `scrollStep` (number): 每次滚动像素数，默认 1
  - `autoStart` (boolean): 是否自动开始，默认 true

**示例：**
```javascript
InventoryPreview.init('#inventoryTableBody', {
    scrollSpeed: 40,
    scrollStep: 1,
    autoStart: true
});
```

### InventoryPreview.start()

开始自动滚动

### InventoryPreview.stop()

停止自动滚动

### InventoryPreview.reset()

重置滚动位置到顶部

### InventoryPreview.setScrollSpeed(speed, step)

设置滚动速度

**参数：**
- `speed` (number): 滚动间隔（毫秒）
- `step` (number): 每次滚动像素数

**示例：**
```javascript
// 更快的滚动：每 20ms 滚动 2px
InventoryPreview.setScrollSpeed(20, 2);
```

### InventoryPreview.loadData(data)

加载自定义数据

**参数：**
- `data` (array): 数据数组

### InventoryPreview.getConfig()

获取当前配置

**返回：**
```javascript
{
    scrollSpeed: 40,
    scrollStep: 1,
    isScrolling: true
}
```

### InventoryPreview.destroy()

销毁组件，清理资源

## 接受标准验证

✅ **页面加载后表格自动滚动**
- 组件初始化后自动开始滚动（可配置）

✅ **滚动过程中表头始终可见且不动**
- 表头固定在独立容器中，不受滚动影响

✅ **内容滚动到底部后平滑重新开始**
- 检测到达底部时自动重置 scrollTop 为 0

✅ **在不同屏幕分辨率下正常工作**
- 使用响应式设计，支持桌面、平板、手机

## 浏览器兼容性

- ✅ Chrome/Edge (最新版)
- ✅ Firefox (最新版)
- ✅ Safari (最新版)
- ✅ IE 11+ (需要 polyfill)

## 优化建议

1. **性能优化**：如果数据量很大（>1000 行），建议使用虚拟滚动技术
2. **平滑滚动**：可以使用 `requestAnimationFrame` 替代 `setInterval` 获得更流畅的效果
3. **暂停/恢复**：鼠标悬停时暂停滚动，移开后恢复
4. **滚动速度**：可以根据内容长度动态调整滚动速度

## 常见问题

### Q: 表头和表体列宽不对齐怎么办？

**A:** 确保两个 table 都使用了 `table-layout: fixed` 并且列宽定义一致。

### Q: 如何修改滚动速度？

**A:** 使用 `setScrollSpeed` 方法或修改 `scrollSpeed` 和 `scrollStep` 配置。

### Q: 可以支持横向滚动吗？

**A:** 当前版本只支持垂直滚动，如需横向滚动需修改代码逻辑。

### Q: 如何在滚动时暂停？

**A:** 添加鼠标事件监听：
```javascript
container.addEventListener('mouseenter', function() {
    InventoryPreview.stop();
});
container.addEventListener('mouseleave', function() {
    InventoryPreview.start();
});
```

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！
