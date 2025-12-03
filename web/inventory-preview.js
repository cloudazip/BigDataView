/**
 * 库存预览表格组件
 * 功能：表头固定，表体自动滚动（每40ms滚动1px）
 */

var InventoryPreview = (function() {
    'use strict';
    
    // 私有变量
    var config = {
        container: null,              // 表体容器
        scrollInterval: null,         // 滚动定时器
        isScrolling: false,          // 是否正在滚动
        scrollSpeed: 40,             // 滚动间隔（毫秒）
        scrollStep: 1,               // 每次滚动的像素数
        autoStart: true              // 是否自动开始滚动
    };
    
    // 示例数据
    var sampleData = {
        categories: ['电子产品', '办公用品', '食品饮料', '日用百货', '服装鞋帽', '图书音像', '家居用品', '运动户外'],
        products: [
            '笔记本电脑', '台式电脑', '平板电脑', '智能手机', '智能手表',
            '无线鼠标', '机械键盘', '显示器', '打印机', '扫描仪',
            'A4复印纸', '订书机', '文件夹', '圆珠笔', '记号笔',
            '计算器', '白板笔', '便签纸', '档案盒', '文件袋',
            '矿泉水', '咖啡', '茶叶', '饼干', '方便面',
            '薯片', '巧克力', '口香糖', '果汁', '功能饮料',
            '洗手液', '纸巾', '垃圾袋', '拖把', '清洁剂',
            '洗衣液', '肥皂', '牙膏', '牙刷', '毛巾',
            '衬衫', '裤子', '运动鞋', '袜子', '帽子',
            '背包', '皮带', '围巾', '手套', 'T恤',
            '小说', '杂志', 'CD光盘', '耳机', 'U盘'
        ]
    };
    
    /**
     * 初始化组件
     * @param {string} containerSelector - 表体容器的选择器
     * @param {Object} options - 配置选项
     */
    function init(containerSelector, options) {
        // 合并配置
        if (options) {
            for (var key in options) {
                if (options.hasOwnProperty(key)) {
                    config[key] = options[key];
                }
            }
        }
        
        // 获取容器元素
        config.container = document.querySelector(containerSelector);
        
        if (!config.container) {
            console.error('找不到指定的容器元素：' + containerSelector);
            return false;
        }
        
        // 生成示例数据
        generateSampleData();
        
        // 如果配置为自动开始，则启动滚动
        if (config.autoStart) {
            setTimeout(start, 1000);
        }
        
        return true;
    }
    
    /**
     * 生成示例数据
     */
    function generateSampleData() {
        var tbody = document.getElementById('dataRows');
        if (!tbody) {
            console.error('找不到表体元素 #dataRows');
            return;
        }
        
        tbody.innerHTML = '';
        
        // 生成50条示例数据
        for (var i = 1; i <= 50; i++) {
            var product = sampleData.products[Math.floor(Math.random() * sampleData.products.length)];
            var category = sampleData.categories[Math.floor(Math.random() * sampleData.categories.length)];
            var quantity = Math.floor(Math.random() * 1000);
            var price = (Math.random() * 500 + 10).toFixed(2);
            
            // 根据库存数量确定状态
            var status, statusClass;
            if (quantity > 100) {
                status = '库存充足';
                statusClass = 'status-in-stock';
            } else if (quantity > 20) {
                status = '库存偏低';
                statusClass = 'status-low-stock';
            } else {
                status = '库存不足';
                statusClass = 'status-out-stock';
            }
            
            // 创建表格行
            var tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="col-id">${String(i).padStart(4, '0')}</td>
                <td class="col-name">${product}</td>
                <td class="col-category">${category}</td>
                <td class="col-quantity">${quantity}</td>
                <td class="col-price">¥${price}</td>
                <td class="col-status"><span class="status-badge ${statusClass}">${status}</span></td>
            `;
            
            tbody.appendChild(tr);
        }
    }
    
    /**
     * 开始自动滚动
     */
    function start() {
        if (config.isScrolling) {
            console.log('已经在滚动中...');
            return;
        }
        
        if (!config.container) {
            console.error('容器未初始化');
            return;
        }
        
        config.isScrolling = true;
        
        // 设置定时器，每40ms滚动1px
        config.scrollInterval = setInterval(function() {
            // 滚动表体容器
            config.container.scrollTop += config.scrollStep;
            
            // 判断是否滚动到底部
            var isAtBottom = config.container.scrollTop >= 
                (config.container.scrollHeight - config.container.clientHeight);
            
            // 到达底部时重置到顶部，实现循环滚动
            if (isAtBottom) {
                config.container.scrollTop = 0;
            }
        }, config.scrollSpeed);
        
        console.log('开始自动滚动（每' + config.scrollSpeed + 'ms滚动' + config.scrollStep + 'px）');
    }
    
    /**
     * 停止自动滚动
     */
    function stop() {
        if (config.scrollInterval) {
            clearInterval(config.scrollInterval);
            config.scrollInterval = null;
            config.isScrolling = false;
            console.log('停止滚动');
        }
    }
    
    /**
     * 重置滚动位置
     */
    function reset() {
        stop();
        if (config.container) {
            config.container.scrollTop = 0;
            console.log('重置滚动位置');
        }
    }
    
    /**
     * 设置滚动速度
     * @param {number} speed - 滚动间隔（毫秒）
     * @param {number} step - 每次滚动的像素数
     */
    function setScrollSpeed(speed, step) {
        var wasScrolling = config.isScrolling;
        
        if (wasScrolling) {
            stop();
        }
        
        config.scrollSpeed = speed || config.scrollSpeed;
        config.scrollStep = step || config.scrollStep;
        
        if (wasScrolling) {
            start();
        }
        
        console.log('滚动速度已更新：每' + config.scrollSpeed + 'ms滚动' + config.scrollStep + 'px');
    }
    
    /**
     * 加载自定义数据
     * @param {Array} data - 数据数组
     */
    function loadData(data) {
        var tbody = document.getElementById('dataRows');
        if (!tbody) {
            console.error('找不到表体元素 #dataRows');
            return;
        }
        
        tbody.innerHTML = '';
        
        data.forEach(function(item, index) {
            var tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="col-id">${String(index + 1).padStart(4, '0')}</td>
                <td class="col-name">${item.name || ''}</td>
                <td class="col-category">${item.category || ''}</td>
                <td class="col-quantity">${item.quantity || 0}</td>
                <td class="col-price">¥${item.price || '0.00'}</td>
                <td class="col-status"><span class="status-badge ${item.statusClass || 'status-in-stock'}">${item.status || ''}</span></td>
            `;
            tbody.appendChild(tr);
        });
        
        console.log('已加载 ' + data.length + ' 条数据');
    }
    
    /**
     * 获取当前配置
     */
    function getConfig() {
        return {
            scrollSpeed: config.scrollSpeed,
            scrollStep: config.scrollStep,
            isScrolling: config.isScrolling
        };
    }
    
    /**
     * 销毁组件
     */
    function destroy() {
        stop();
        config.container = null;
        console.log('组件已销毁');
    }
    
    // 暴露公共 API
    return {
        init: init,
        start: start,
        stop: stop,
        reset: reset,
        setScrollSpeed: setScrollSpeed,
        loadData: loadData,
        getConfig: getConfig,
        destroy: destroy
    };
})();

// 兼容 CommonJS 模块
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = InventoryPreview;
}
