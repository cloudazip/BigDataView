# 库存预览表格组件 - 集成指南

## 快速开始

### 查看演示效果

直接在浏览器中打开演示文件查看效果：

```bash
# 打开演示页面
open web/inventory-preview-demo.html

# 或使用本地服务器
cd web
python3 -m http.server 8000
# 访问 http://localhost:8000/inventory-preview-demo.html
```

## 集成到现有项目

### 方法一：最简单集成（推荐新手）

1. **复制文件**
   ```bash
   cp web/inventory-preview.css your-project/css/
   cp web/inventory-preview.js your-project/js/
   ```

2. **在 HTML 中引入**
   ```html
   <!DOCTYPE html>
   <html>
   <head>
       <link rel="stylesheet" href="css/inventory-preview.css">
   </head>
   <body>
       <!-- 你的其他内容 -->
       
       <div class="inventory-table-container">
           <div class="table-header-container">
               <table class="inventory-table">
                   <thead>
                       <tr>
                           <th class="col-id">编号</th>
                           <th class="col-name">商品名称</th>
                           <th class="col-category">类别</th>
                           <th class="col-quantity">数量</th>
                           <th class="col-price">单价</th>
                           <th class="col-status">状态</th>
                       </tr>
                   </thead>
               </table>
           </div>
           
           <div class="table-body-container" id="inventoryTableBody">
               <table class="inventory-table">
                   <tbody id="dataRows">
                       <!-- 数据将通过 JS 动态生成 -->
                   </tbody>
               </table>
           </div>
       </div>
       
       <script src="js/inventory-preview.js"></script>
       <script>
           // 初始化并启动
           InventoryPreview.init('#inventoryTableBody');
           InventoryPreview.start();
       </script>
   </body>
   </html>
   ```

### 方法二：直接复制核心代码

如果你的项目已有样式系统，只需要核心功能：

```html
<!-- 1. HTML 结构 -->
<div style="position: relative; background: #0f1923; border-radius: 8px; overflow: hidden;">
    <!-- 固定表头 -->
    <div style="position: relative; z-index: 10; background: #0f3460;">
        <table style="width: 100%; table-layout: fixed; border-collapse: separate;">
            <thead>
                <tr>
                    <th style="width: 10%;">编号</th>
                    <th style="width: 25%;">名称</th>
                    <th style="width: 15%;">类别</th>
                    <th style="width: 15%;">数量</th>
                    <th style="width: 15%;">单价</th>
                    <th style="width: 20%;">状态</th>
                </tr>
            </thead>
        </table>
    </div>
    
    <!-- 可滚动表体 -->
    <div id="scrollBody" style="height: 500px; overflow-y: auto; overflow-x: hidden;">
        <table style="width: 100%; table-layout: fixed; border-collapse: separate;">
            <tbody>
                <tr>
                    <td style="width: 10%;">0001</td>
                    <td style="width: 25%;">商品A</td>
                    <td style="width: 15%;">类别1</td>
                    <td style="width: 15%;">100</td>
                    <td style="width: 15%;">¥99.00</td>
                    <td style="width: 20%;">充足</td>
                </tr>
                <!-- 更多数据行 -->
            </tbody>
        </table>
    </div>
</div>

<!-- 2. JavaScript 自动滚动 -->
<script>
(function() {
    var container = document.getElementById('scrollBody');
    var scrollInterval;
    
    function start() {
        scrollInterval = setInterval(function() {
            container.scrollTop += 1;
            if (container.scrollTop >= container.scrollHeight - container.clientHeight) {
                container.scrollTop = 0;
            }
        }, 40);
    }
    
    function stop() {
        clearInterval(scrollInterval);
    }
    
    // 自动开始
    setTimeout(start, 1000);
    
    // 鼠标悬停暂停
    container.addEventListener('mouseenter', stop);
    container.addEventListener('mouseleave', start);
})();
</script>
```

### 方法三：整合到大数据可视化大屏

如果你的项目是大数据可视化大屏（如 web/042 大数据分析系统 等），按以下步骤整合：

1. **在大屏的某个区块中添加表格**
   ```html
   <div class="dataAllBorder01" style="height: 45%;">
       <div class="dataAllBorder02">
           <div class="data_tit">库存预览</div>
           
           <!-- 插入表格组件 -->
           <div class="inventory-table-container" style="height: calc(100% - 40px);">
               <div class="table-header-container">
                   <table class="inventory-table">
                       <thead>
                           <tr>
                               <th class="col-id">编号</th>
                               <th class="col-name">商品</th>
                               <th class="col-quantity">数量</th>
                               <th class="col-status">状态</th>
                           </tr>
                       </thead>
                   </table>
               </div>
               
               <div class="table-body-container" id="inventoryTableBody">
                   <table class="inventory-table">
                       <tbody id="dataRows"></tbody>
                   </table>
               </div>
           </div>
       </div>
   </div>
   ```

2. **调整样式以匹配大屏主题**
   ```css
   /* 覆盖默认样式以匹配你的大屏主题 */
   .inventory-table thead th {
       background-color: rgba(15, 52, 96, 0.5); /* 使用你的主题色 */
       color: #4ecca3; /* 使用你的强调色 */
   }
   
   .inventory-table tbody td {
       color: rgba(255, 255, 255, 0.8); /* 使用你的文字颜色 */
   }
   ```

3. **初始化组件**
   ```javascript
   // 在大屏的 JS 文件中添加
   $(function() {
       // 其他初始化代码...
       
       // 初始化库存表格
       InventoryPreview.init('#inventoryTableBody', {
           scrollSpeed: 40,
           scrollStep: 1,
           autoStart: true
       });
   });
   ```

## 自定义配置

### 修改滚动速度

```javascript
// 更快：每 20ms 滚动 2px
InventoryPreview.setScrollSpeed(20, 2);

// 更慢：每 60ms 滚动 1px
InventoryPreview.setScrollSpeed(60, 1);

// 恢复默认：每 40ms 滚动 1px
InventoryPreview.setScrollSpeed(40, 1);
```

### 加载真实数据

```javascript
// 从 API 获取数据
fetch('/api/inventory')
    .then(response => response.json())
    .then(data => {
        // 转换数据格式
        var tableData = data.map(function(item) {
            return {
                name: item.product_name,
                category: item.category_name,
                quantity: item.stock_quantity,
                price: item.unit_price.toFixed(2),
                status: item.stock_quantity > 100 ? '充足' : '偏低',
                statusClass: item.stock_quantity > 100 ? 'status-in-stock' : 'status-low-stock'
            };
        });
        
        // 加载数据
        InventoryPreview.loadData(tableData);
        InventoryPreview.start();
    });
```

### 添加鼠标悬停暂停

```javascript
var container = document.getElementById('inventoryTableBody');

container.addEventListener('mouseenter', function() {
    InventoryPreview.stop();
});

container.addEventListener('mouseleave', function() {
    InventoryPreview.start();
});
```

### 自定义列宽

在 CSS 中修改列宽定义：

```css
.col-id { width: 8%; }        /* 编号 */
.col-name { width: 30%; }     /* 名称 */
.col-category { width: 12%; } /* 类别 */
.col-quantity { width: 15%; } /* 数量 */
.col-price { width: 15%; }    /* 单价 */
.col-status { width: 20%; }   /* 状态 */
```

**注意：** 表头和表体的列宽定义必须完全一致！

## 常见问题

### Q1: 表头和表体列宽不对齐？

**原因：** 两个 table 的列宽定义不一致

**解决：**
1. 确保两个 table 都使用 `table-layout: fixed`
2. 确保表头和表体使用相同的列宽 class
3. 检查是否有其他 CSS 覆盖了列宽

### Q2: 滚动条影响了表格宽度对齐？

**解决方案：**
```css
/* 让表头也预留滚动条宽度 */
.table-header-container {
    padding-right: 10px; /* 滚动条宽度 */
}
```

### Q3: 如何隐藏滚动条但保持滚动功能？

```css
.table-body-container {
    overflow-y: scroll;
    scrollbar-width: none;  /* Firefox */
    -ms-overflow-style: none;  /* IE/Edge */
}

.table-body-container::-webkit-scrollbar {
    display: none;  /* Chrome/Safari */
}
```

### Q4: 页面有多个表格如何处理？

```javascript
// 初始化多个实例
var table1 = Object.create(InventoryPreview);
var table2 = Object.create(InventoryPreview);

table1.init('#table1Body');
table2.init('#table2Body');

table1.start();
table2.start();
```

### Q5: 如何在 Vue/React 中使用？

**Vue 示例：**
```vue
<template>
  <div class="inventory-table-container">
    <!-- 表头 -->
    <div class="table-header-container">
      <table class="inventory-table">
        <thead>
          <tr>
            <th v-for="col in columns" :key="col.key" :class="col.class">
              {{ col.title }}
            </th>
          </tr>
        </thead>
      </table>
    </div>
    
    <!-- 表体 -->
    <div class="table-body-container" ref="tableBody">
      <table class="inventory-table">
        <tbody>
          <tr v-for="row in data" :key="row.id">
            <td v-for="col in columns" :key="col.key" :class="col.class">
              {{ row[col.key] }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      scrollInterval: null,
      columns: [...],
      data: [...]
    };
  },
  mounted() {
    this.startScroll();
  },
  beforeUnmount() {
    this.stopScroll();
  },
  methods: {
    startScroll() {
      const container = this.$refs.tableBody;
      this.scrollInterval = setInterval(() => {
        container.scrollTop += 1;
        if (container.scrollTop >= container.scrollHeight - container.clientHeight) {
          container.scrollTop = 0;
        }
      }, 40);
    },
    stopScroll() {
      clearInterval(this.scrollInterval);
    }
  }
};
</script>
```

## 性能优化建议

### 大数据量优化

当数据量超过 1000 行时：

```javascript
// 使用虚拟滚动库（如 virtual-scroll）
// 或者只渲染可见区域的数据
function renderVisibleRows() {
    var container = document.getElementById('inventoryTableBody');
    var scrollTop = container.scrollTop;
    var rowHeight = 40; // 每行高度
    var visibleRows = Math.ceil(container.clientHeight / rowHeight);
    var startIndex = Math.floor(scrollTop / rowHeight);
    var endIndex = startIndex + visibleRows + 5; // 多渲染几行作为缓冲
    
    // 只渲染 startIndex 到 endIndex 的数据
    renderRows(allData.slice(startIndex, endIndex));
}
```

### 使用 requestAnimationFrame

更流畅的动画：

```javascript
function smoothScroll() {
    var container = document.getElementById('inventoryTableBody');
    var lastTime = 0;
    var scrollSpeed = 25; // px/s
    
    function animate(currentTime) {
        if (lastTime) {
            var delta = currentTime - lastTime;
            container.scrollTop += (scrollSpeed * delta) / 1000;
            
            if (container.scrollTop >= container.scrollHeight - container.clientHeight) {
                container.scrollTop = 0;
            }
        }
        lastTime = currentTime;
        requestAnimationFrame(animate);
    }
    
    requestAnimationFrame(animate);
}
```

## 技术支持

如有问题，请查看：
- [详细文档](INVENTORY-PREVIEW-README.md)
- [方案总结](../SOLUTION-SUMMARY.md)
- 或查看源代码中的注释

## 更新日志

### v1.0.0 (2024-12-03)
- ✨ 初始版本发布
- ✅ 实现表头固定、表体滚动
- ✅ 支持每 40ms 滚动 1px
- ✅ 循环滚动功能
- ✅ 响应式设计
- ✅ 完整的 API 接口
