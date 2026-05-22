<template>
  <div class="usage-manual-view">
    <section class="manual-doc-shell">
      <!-- 文档头部：删除标题 hover 弹出目录，只保留标题 -->
      <header class="manual-doc-header">
        <div>
          <div class="manual-doc-eyebrow">
            {{ t('manual.heroEyebrow') }}
          </div>

          <h1 class="manual-doc-title">
            {{ t('manual.title') }}
          </h1>

          <p class="manual-doc-desc">
            {{ t('manual.heroDesc') }}
          </p>
        </div>

        <div class="manual-doc-stat">
          <span>{{ t('manual.chapterCount') }}</span>
          <strong>{{ manualSections.length }}</strong>
        </div>
      </header>

      <!-- 文档主体：目录可收起 / 展开 -->
      <div
        class="manual-doc-body"
        :class="{ 'manual-doc-body--toc-collapsed': tocCollapsed }"
      >
        <aside class="manual-doc-toc">
          <button
            class="manual-doc-toc__toggle"
            type="button"
            :title="tocCollapsed ? t('manual.expandCatalog') : t('manual.collapseCatalog')"
            @click="tocCollapsed = !tocCollapsed"
          >
            <span class="manual-doc-toc__toggle-icon">
              {{ tocCollapsed ? '›' : '‹' }}
            </span>
          </button>

          <Transition name="manual-toc-fade">
            <div v-if="!tocCollapsed" class="manual-doc-toc__content">
              <div class="manual-doc-toc__title">
                {{ t('manual.catalog') }}
              </div>

              <button
                v-for="item in manualSections"
                :key="item.id"
                type="button"
                class="manual-doc-toc__item"
                :class="{ active: activeSection === item.id }"
                @click="scrollToSection(item.id)"
              >
                {{ t(item.titleKey) }}
              </button>
            </div>
          </Transition>
        </aside>

        <main class="manual-doc-content">
          <MarkdownRenderer :source="manualMarkdown" />
        </main>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import MarkdownRenderer from '@/components/MarkdownRenderer.vue'

const { t, locale } = useI18n()
const route = useRoute()

const activeSection = ref('intro')
const tocCollapsed = ref(false)
let sectionObserver = null

const manualSections = [
  {
    id: 'intro',
    titleKey: 'manual.section.intro'
  },
  {
    id: 'environment',
    titleKey: 'manual.section.environment'
  },
  {
    id: 'deploy',
    titleKey: 'manual.section.deploy'
  },
  {
    id: 'config',
    titleKey: 'manual.section.config'
  },
  {
    id: 'usage',
    titleKey: 'manual.section.usage'
  },
  {
    id: 'notice',
    titleKey: 'manual.section.notice'
  }
]

const manualMarkdown = computed(() => {
  if (locale.value === 'en') {
    return `
# ${t('manual.section.intro')}

**Adaptive-TX** is an adaptive multi-mode distributed transaction demonstration system.

The core goal of this system is not to implement a complete e-commerce platform, but to demonstrate how different business scenario features can be matched to different distributed transaction modes.

The current demo uses an order business as the sample scenario. Product, inventory, account and order data are used only as business carriers for transaction execution.

The system focuses on:

- Transaction mode matching
- Transaction execution dispatching
- AT / TCC / XA execution demonstration
- Execution result recording
- Rollback result display
- Basic data observation

# ${t('manual.section.environment')}

Before running this system, prepare the following environment:

- JDK 17
- Maven
- MySQL 8
- Nacos 2.3.2
- Seata Server 2.5.0
- Backend project: adaptive-tx
- Frontend project: adaptive-tx-front

# ${t('manual.section.deploy')}

The recommended deployment process is:

1. Start MySQL.
2. Start Nacos.
3. Start Seata Server.
4. Import Seata Server database tables.
5. Import Adaptive-TX system tables.
6. Start backend services.
7. Start the frontend console.
8. Access the system through the browser.

## Seata Server SQL

Seata Server requires transaction coordination tables when DB storage mode is used. The uploaded SQL contains tables such as \`global_table\`, \`branch_table\`, \`lock_table\`, \`distributed_lock\` and \`vgroup_table\`.

## Adaptive-TX System SQL

The following tables are used by this system to store scenario configuration, transaction modes, matching records and execution records.

\`\`\`sql
USE tx_platform;

CREATE TABLE IF NOT EXISTS t_scene_config (
  id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT 'Primary key',
  scene_code VARCHAR(50) NOT NULL COMMENT 'Scene code',
  scene_name VARCHAR(100) NOT NULL COMMENT 'Scene name',
  consistency_level VARCHAR(20) NOT NULL COMMENT 'Consistency level',
  need_reservation TINYINT(1) NOT NULL DEFAULT 0 COMMENT 'Need reservation: 0 no, 1 yes',
  performance_sensitive TINYINT(1) NOT NULL DEFAULT 0 COMMENT 'Performance sensitive: 0 no, 1 yes',
  allow_business_intrusion TINYINT(1) NOT NULL DEFAULT 1 COMMENT 'Allow business intrusion: 0 no, 1 yes',
  product_id BIGINT NULL COMMENT 'Product ID',
  buy_count INT NULL COMMENT 'Buy count',
  remark VARCHAR(255) NULL COMMENT 'Remark',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Create time',
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Update time'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='Scene configuration table';

CREATE TABLE IF NOT EXISTS t_tx_mode (
  id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT 'Primary key',
  mode_code VARCHAR(20) NOT NULL COMMENT 'Mode code',
  mode_name VARCHAR(50) NOT NULL COMMENT 'Mode name',
  mode_desc VARCHAR(255) NULL COMMENT 'Mode description',
  status TINYINT(1) NOT NULL DEFAULT 1 COMMENT 'Status: 0 disabled, 1 enabled',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Create time',
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Update time',
  UNIQUE KEY uk_mode_code (mode_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='Transaction mode table';

CREATE TABLE IF NOT EXISTS t_mode_match_record (
  id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT 'Primary key',
  scene_config_id BIGINT NOT NULL COMMENT 'Scene configuration ID',
  mode_code VARCHAR(20) NOT NULL COMMENT 'Matched transaction mode code',
  match_reason VARCHAR(500) NULL COMMENT 'Match reason',
  rule_snapshot VARCHAR(1000) NULL COMMENT 'Rule snapshot',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Create time',
  KEY idx_scene_config_id (scene_config_id),
  KEY idx_mode_code (mode_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='Mode match record table';

CREATE TABLE IF NOT EXISTS t_tx_execute_record (
  id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT 'Primary key',
  scene_config_id BIGINT NOT NULL COMMENT 'Scene configuration ID',
  match_record_id BIGINT NULL COMMENT 'Mode match record ID',
  order_no VARCHAR(64) NULL COMMENT 'Order number',
  tx_mode VARCHAR(20) NOT NULL COMMENT 'Transaction mode',
  execute_status VARCHAR(20) NOT NULL COMMENT 'Execution status',
  execute_time_ms BIGINT NULL COMMENT 'Execution time in milliseconds',
  rollback_flag TINYINT(1) NOT NULL DEFAULT 0 COMMENT 'Rollback flag: 0 no, 1 yes',
  fail_reason VARCHAR(500) NULL COMMENT 'Failure reason',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Create time',
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Update time',
  KEY idx_scene_config_id (scene_config_id),
  KEY idx_match_record_id (match_record_id),
  KEY idx_order_no (order_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='Transaction execution record table';
\`\`\`

# ${t('manual.section.config')}

The system mainly needs the following backend configuration:

- MySQL datasource configuration
- Nacos service discovery configuration
- Seata transaction group configuration
- Gateway route configuration
- Service-to-service OpenFeign configuration
- Transaction execution mode configuration

The frontend only needs to access the Gateway address. In this project, the default Gateway address is:

\`\`\`text
http://localhost:10010
\`\`\`

# ${t('manual.section.usage')}

The system uses the order scenario as the default demo business. If another business scenario needs to be added, such as coupon grabbing or points deduction, the user should implement a new backend executor.

The executor abstraction is:

\`\`\`java
@Data
public class ExecutorSupport {

    private String orderNo;
    private String executeStatus;
    private Integer rollbackFlag;
    private String failReason;
}
\`\`\`

\`\`\`java
public interface ScenarioTxExecutor {

    /**
     * Business scenario supported by current executor
     */
    String sceneCode();

    /**
     * Transaction mode supported by current executor
     */
    String txMode();

    /**
     * Execute concrete business logic
     */
    ExecutorSupport execute(PlatformExecuteRequest request);
}
\`\`\`

\`\`\`java
public interface ScenarioTxExecutorFactory {
    ScenarioTxExecutor getExecutor(String sceneCode, String txMode);
}
\`\`\`

The factory registers all executors automatically:

\`\`\`java
@Component
public class ScenarioTxExecutorFactoryImpl implements ScenarioTxExecutorFactory {

    @Autowired
    private List<ScenarioTxExecutor> executors;

    private final Map<String, ScenarioTxExecutor> executorMap = new HashMap<>();

    @PostConstruct
    public void init() {
        for (ScenarioTxExecutor executor : executors) {
            String key = buildKey(executor.sceneCode(), executor.txMode());
            if (executorMap.containsKey(key)) {
                throw new IllegalStateException("Duplicate executor registration, key=" + key);
            }
            executorMap.put(key, executor);
        }
    }

    @Override
    public ScenarioTxExecutor getExecutor(String sceneCode, String txMode) {
        String key = buildKey(sceneCode, txMode);
        ScenarioTxExecutor executor = executorMap.get(key);
        if (executor == null) {
            throw new BizException(
                    ResultCode.TX_EXECUTE_FAIL.getCode(),
                    "No executable executor found, sceneCode=" + sceneCode + ", txMode=" + txMode
            );
        }
        return executor;
    }

    private String buildKey(String sceneCode, String txMode) {
        return normalize(sceneCode) + "_" + normalize(txMode);
    }

    private String normalize(String value) {
        return value == null ? "" : value.trim().toUpperCase();
    }
}
\`\`\`

Typical usage flow:

1. The user deploys the system.
2. The user enters business scenario features on the frontend.
3. The backend matches the transaction mode.
4. The backend selects the executor by \`sceneCode + txMode\`.
5. The selected executor executes the business logic.
6. The frontend displays matched mode, execution status, rollback flag and failure reason.
7. Records can be checked in execution record and base data pages.

For example, the current order demo may use:

- \`ORDER_AT\`
- \`ORDER_TCC\`
- \`ORDER_XA\`

If the user wants to add a coupon grabbing scenario, the user may add:

- \`COUPON_AT\`
- \`COUPON_TCC\`
- \`COUPON_XA\`

# ${t('manual.section.notice')}

Notes:

- This system is a transaction mode matching and execution demonstration platform.
- Product, inventory, account and order data are only demo business data.
- TCC requires business-level Try / Confirm / Cancel logic.
- AT and XA depend on datasource and Seata runtime configuration.
- A new business scenario should provide its own executor implementation.
`
  }

  return `
# ${t('manual.section.intro')}

**Adaptive-TX** 是一个自适应多模式分布式事务演示系统。

本系统的核心目标不是实现完整电商系统，而是演示在不同业务特征下，系统如何自动匹配合适的分布式事务模式，并执行对应的业务链路。

当前系统以下单业务作为演示场景，商品、库存、账户、订单等数据只是为了支撑事务链路执行而设计的业务载体。

系统重点包括：

- 事务模式匹配
- 事务执行分发
- AT / TCC / XA 执行演示
- 执行结果记录
- 回滚结果展示
- 基础数据观测

# ${t('manual.section.environment')}

运行本系统前，需要准备以下基础环境：

- JDK 17
- Maven
- MySQL 8
- Nacos 2.3.2
- Seata Server 2.5.0
- 后端项目：adaptive-tx
- 前端项目：adaptive-tx-front

# ${t('manual.section.deploy')}

推荐安装与部署流程如下：

1. 启动 MySQL。
2. 启动 Nacos。
3. 启动 Seata Server。
4. 导入 Seata Server 所需表。
5. 导入 Adaptive-TX 系统所需表。
6. 启动后端各个微服务。
7. 启动前端控制台。
8. 通过浏览器访问系统页面。

## Seata Server 所需表

当 Seata Server 使用 DB 存储模式时，需要导入事务协调相关表。包含 \`global_table\`、\`branch_table\`、\`lock_table\`、\`distributed_lock\`、\`vgroup_table\` 等表。

## Adaptive-TX 系统所需表

以下表用于存储系统的场景配置、事务模式、模式匹配记录和事务执行记录。

\`\`\`sql
USE tx_platform;

CREATE TABLE IF NOT EXISTS t_scene_config (
  id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键',
  scene_code VARCHAR(50) NOT NULL COMMENT '场景编码',
  scene_name VARCHAR(100) NOT NULL COMMENT '场景名称',
  consistency_level VARCHAR(20) NOT NULL COMMENT '一致性要求',
  need_reservation TINYINT(1) NOT NULL DEFAULT 0 COMMENT '是否需要资源预留：0否1是',
  performance_sensitive TINYINT(1) NOT NULL DEFAULT 0 COMMENT '是否对性能敏感：0否1是',
  allow_business_intrusion TINYINT(1) NOT NULL DEFAULT 1 COMMENT '是否允许业务侵入：0否1是',
  product_id BIGINT NULL COMMENT '商品ID',
  buy_count INT NULL COMMENT '购买数量',
  remark VARCHAR(255) NULL COMMENT '备注',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='场景配置表';

CREATE TABLE IF NOT EXISTS t_tx_mode (
  id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键',
  mode_code VARCHAR(20) NOT NULL COMMENT '模式编码',
  mode_name VARCHAR(50) NOT NULL COMMENT '模式名称',
  mode_desc VARCHAR(255) NULL COMMENT '模式说明',
  status TINYINT(1) NOT NULL DEFAULT 1 COMMENT '状态：0停用1启用',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  UNIQUE KEY uk_mode_code (mode_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='事务模式表';

CREATE TABLE IF NOT EXISTS t_mode_match_record (
  id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键',
  scene_config_id BIGINT NOT NULL COMMENT '场景配置ID',
  mode_code VARCHAR(20) NOT NULL COMMENT '匹配出的事务模式编码',
  match_reason VARCHAR(500) NULL COMMENT '匹配原因',
  rule_snapshot VARCHAR(1000) NULL COMMENT '规则快照/匹配参数快照',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  KEY idx_scene_config_id (scene_config_id),
  KEY idx_mode_code (mode_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='模式匹配记录表';

CREATE TABLE IF NOT EXISTS t_tx_execute_record (
  id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键',
  scene_config_id BIGINT NOT NULL COMMENT '场景配置ID',
  match_record_id BIGINT NULL COMMENT '模式匹配记录ID',
  order_no VARCHAR(64) NULL COMMENT '订单编号',
  tx_mode VARCHAR(20) NOT NULL COMMENT '本次执行采用的事务模式',
  execute_status VARCHAR(20) NOT NULL COMMENT '执行状态',
  execute_time_ms BIGINT NULL COMMENT '执行耗时（毫秒）',
  rollback_flag TINYINT(1) NOT NULL DEFAULT 0 COMMENT '是否发生回滚：0否1是',
  fail_reason VARCHAR(500) NULL COMMENT '失败原因',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  KEY idx_scene_config_id (scene_config_id),
  KEY idx_match_record_id (match_record_id),
  KEY idx_order_no (order_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='事务执行记录表';
\`\`\`

# ${t('manual.section.config')}

系统核心配置主要包括：

- MySQL 数据源配置
- Nacos 服务注册与发现配置
- Seata 事务分组配置
- Gateway 网关路由配置
- OpenFeign 服务调用配置
- 事务模式执行配置

前端只需要访问网关地址。当前项目默认网关地址为：

\`\`\`text
http://localhost:10010
\`\`\`

# ${t('manual.section.usage')}

当前系统以下单业务作为默认演示业务。使用者如果要接入新的业务场景，例如抢券业务、积分扣减业务、充值业务等，核心扩展点在后端执行器。

执行器返回结构如下：

\`\`\`java
@Data
public class ExecutorSupport {

    private String orderNo;
    private String executeStatus;
    private Integer rollbackFlag;
    private String failReason;
}
\`\`\`

业务执行器接口如下：

\`\`\`java
public interface ScenarioTxExecutor {

    /**
     * 当前执行器支持的业务场景
     */
    String sceneCode();

    /**
     * 当前执行器支持的事务模式
     */
    String txMode();

    /**
     * 执行具体业务
     */
    ExecutorSupport execute(PlatformExecuteRequest request);
}
\`\`\`

执行器工厂接口如下：

\`\`\`java
public interface ScenarioTxExecutorFactory {
    ScenarioTxExecutor getExecutor(String sceneCode, String txMode);
}
\`\`\`

执行器工厂会在项目启动时自动收集所有 \`ScenarioTxExecutor\` 实现类，并按照 \`sceneCode + txMode\` 注册：

\`\`\`java
@Component
public class ScenarioTxExecutorFactoryImpl implements ScenarioTxExecutorFactory {

    @Autowired
    private List<ScenarioTxExecutor> executors;

    private final Map<String, ScenarioTxExecutor> executorMap = new HashMap<>();

    @PostConstruct
    public void init() {
        for (ScenarioTxExecutor executor : executors) {
            String key = buildKey(executor.sceneCode(), executor.txMode());
            if (executorMap.containsKey(key)) {
                throw new IllegalStateException("执行器重复注册，key=" + key);
            }
            executorMap.put(key, executor);
        }
    }

    @Override
    public ScenarioTxExecutor getExecutor(String sceneCode, String txMode) {
        String key = buildKey(sceneCode, txMode);
        ScenarioTxExecutor executor = executorMap.get(key);
        if (executor == null) {
            throw new BizException(
                    ResultCode.TX_EXECUTE_FAIL.getCode(),
                    "未找到可执行器，sceneCode=" + sceneCode + ", txMode=" + txMode
            );
        }
        return executor;
    }

    private String buildKey(String sceneCode, String txMode) {
        return normalize(sceneCode) + "_" + normalize(txMode);
    }

    private String normalize(String value) {
        return value == null ? "" : value.trim().toUpperCase();
    }
}
\`\`\`

系统使用流程如下：

1. 使用者部署本系统。
2. 使用者在前端输入业务场景配置。
3. 后端根据一致性要求、资源预留需求、性能敏感度、业务侵入接受度等参数匹配事务模式。
4. 后端根据 \`sceneCode + txMode\` 从执行器工厂中获取具体执行器。
5. 执行器执行业务逻辑。
6. 前端展示匹配模式、执行状态、是否回滚、失败原因等结果。
7. 使用者可以在执行记录和基础数据页面查看事务执行前后的数据变化。

当前下单业务可以对应：

- \`ORDER_AT\`
- \`ORDER_TCC\`
- \`ORDER_XA\`

如果后续扩展抢券业务，可以增加：

- \`COUPON_AT\`
- \`COUPON_TCC\`
- \`COUPON_XA\`

也就是说，前端仍然通过业务配置描述当前业务特征，后端通过执行器完成具体业务链路执行。

# ${t('manual.section.notice')}

注意事项：

- 本系统是事务模式匹配与执行演示平台，不是完整电商系统。
- 商品、库存、账户、订单只是为了演示事务链路而设计的业务数据。
- TCC 模式天然需要 Try / Confirm / Cancel 业务逻辑。
- AT 与 XA 依赖数据源、Seata 配置和运行时环境。
- 新增业务场景时，重点是实现对应的 \`ScenarioTxExecutor\` 执行器。
`
})

onMounted(async () => {
  await nextTick()
  handleHashScroll()
  initScrollSpy()
})

onBeforeUnmount(() => {
  if (sectionObserver) {
    sectionObserver.disconnect()
    sectionObserver = null
  }
})

watch(
  () => route.hash,
  async () => {
    await nextTick()
    handleHashScroll()
  }
)

watch(
  () => locale.value,
  async () => {
    await nextTick()
    initScrollSpy()
  }
)

function handleHashScroll() {
  if (!route.hash) return

  const id = route.hash.replace('#', '')
  scrollToSection(id)
}

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return

  activeSection.value = id

  el.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}

function initScrollSpy() {
  if (sectionObserver) {
    sectionObserver.disconnect()
  }

  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries.find(entry => entry.isIntersecting)
      if (visible) {
        activeSection.value = visible.target.id
      }
    },
    {
      root: null,
      rootMargin: '-120px 0px -60% 0px',
      threshold: 0.1
    }
  )

  manualSections.forEach(item => {
    const el = document.getElementById(item.id)
    if (el) sectionObserver.observe(el)
  })
}
</script>