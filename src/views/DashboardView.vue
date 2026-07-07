<template>
  <BigScreenLayout>
    <main class="dashboard-view">
      <ScreenHeader />

      <section v-if="dashboard.data" class="dashboard-view__content">
        <div class="dashboard-view__metrics">
          <MetricCard
            v-for="metric in dashboard.data.summary"
            :key="metric.id"
            :metric="metric"
            data-testid="metric-card"
          />
        </div>

        <div class="dashboard-view__grid">
          <div class="dashboard-view__left">
            <BasePanel title="访问趋势">
              <LineTrendChart :data="dashboard.data.trend" />
            </BasePanel>
            <BasePanel title="分类占比">
              <PieStatusChart :data="dashboard.data.categories" />
            </BasePanel>
          </div>

          <BasePanel title="星穹数据中枢" class="dashboard-view__hub">
            <DataHubChart :data="dashboard.data.hubNodes" />
          </BasePanel>

          <div class="dashboard-view__right">
            <BasePanel title="城市访问排名">
              <BarRankingChart :data="dashboard.data.ranking" />
            </BasePanel>
            <BasePanel title="星穹能力模型">
              <RadarAbilityChart :data="dashboard.data.radar" />
            </BasePanel>
          </div>
        </div>

        <div class="dashboard-view__footer">
          <BasePanel title="实时动态 · 告警中心" class="dashboard-view__activity">
            <div class="activity-scroll">
              <div class="activity-scroll__track">
                <span
                  v-for="activity in dashboard.data.activities"
                  :key="activity.id"
                  :class="`activity-tag activity-tag--${activity.level}`"
                >
                  <span class="activity-tag__dot"></span>
                  <span class="activity-tag__time">{{ activity.time }}</span>
                  <span class="activity-tag__message">{{ activity.message }}</span>
                </span>
                <!-- 复制一份实现无缝滚动 -->
                <span
                  v-for="activity in dashboard.data.activities"
                  :key="`dup-${activity.id}`"
                  :class="`activity-tag activity-tag--${activity.level}`"
                  aria-hidden="true"
                >
                  <span class="activity-tag__dot"></span>
                  <span class="activity-tag__time">{{ activity.time }}</span>
                  <span class="activity-tag__message">{{ activity.message }}</span>
                </span>
              </div>
            </div>
          </BasePanel>
        </div>
      </section>

      <section v-else class="dashboard-view__state">
        {{ dashboard.error || '数据加载中...' }}
      </section>
    </main>
  </BigScreenLayout>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

import BarRankingChart from '../charts/BarRankingChart.vue'
import LineTrendChart from '../charts/LineTrendChart.vue'
import DataHubChart from '../charts/DataHubChart.vue'
import PieStatusChart from '../charts/PieStatusChart.vue'
import RadarAbilityChart from '../charts/RadarAbilityChart.vue'
import BasePanel from '../components/BasePanel.vue'
import MetricCard from '../components/MetricCard.vue'
import ScreenHeader from '../components/ScreenHeader.vue'
import BigScreenLayout from '../layouts/BigScreenLayout.vue'
import { useDashboardStore } from '../stores/dashboardStore'

const dashboard = useDashboardStore()

onMounted(() => {
  void dashboard.loadDashboard()
})
</script>

<style scoped>
.dashboard-view {
  display: grid;
  grid-template-rows: 82px 1fr;
  width: 100%;
  height: 100%;
  color: var(--text);
}

.dashboard-view__content {
  display: grid;
  grid-template-rows: 112px 1fr 66px;
  gap: 12px;
  min-height: 0;
  padding: 12px 20px 14px;
}

.dashboard-view__metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  min-height: 0;
}

.dashboard-view__grid {
  display: grid;
  grid-template-columns: 26% 1fr 26%;
  gap: 14px;
  min-height: 0;
}

.dashboard-view__left,
.dashboard-view__right {
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: 14px;
  min-height: 0;
}

.dashboard-view__hub {
  min-height: 0;
}

.dashboard-view__footer {
  min-height: 0;
}

.dashboard-view__activity {
  min-height: 0;
}

/* ----- 滚动告警条 ----- */
.activity-scroll {
  overflow: hidden;
  height: 100%;
}

.activity-scroll__track {
  display: flex;
  gap: 16px;
  align-items: center;
  height: 100%;
  animation: marquee 30s linear infinite;
  white-space: nowrap;
}

.activity-scroll:hover .activity-scroll__track {
  animation-play-state: paused;
}

.activity-tag {
  display: inline-flex;
  flex-shrink: 0;
  gap: 8px;
  align-items: center;
  padding: 8px 16px;
  background: rgb(11 36 62 / 72%);
  border: 1px solid rgb(99 208 255 / 14%);
  border-radius: 20px;
}

.activity-tag__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--cyan);
  box-shadow: 0 0 8px var(--cyan);
}

.activity-tag__time {
  font-size: 12px;
  color: var(--cyan);
  font-variant-numeric: tabular-nums;
}

.activity-tag__message {
  font-size: 13px;
  color: #cfe9f7;
}

.activity-tag--success .activity-tag__dot {
  background: var(--green);
  box-shadow: 0 0 10px var(--green);
}
.activity-tag--success .activity-tag__time { color: var(--green); }

.activity-tag--warning .activity-tag__dot {
  background: var(--yellow);
  box-shadow: 0 0 10px var(--yellow);
}
.activity-tag--warning .activity-tag__time { color: var(--yellow); }

.activity-tag--info .activity-tag__dot {
  background: var(--cyan);
  box-shadow: 0 0 10px var(--cyan);
}

@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.dashboard-view__state {
  display: grid;
  place-items: center;
  font-size: 20px;
  color: var(--muted);
}
</style>
