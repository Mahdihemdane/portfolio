/**
 * Vue 3 Micro-Frontend: DevOps & Cloud Architecture Simulator
 * Mahdi Hemdane Portfolio
 * 
 * Demonstrates a decoupled micro-frontend module using Vue 3 Composition API,
 * cleanly mounted into an isolated DOM container without mixing React & Vue component trees.
 */
(function() {
  function initVueMicroApp(retries = 30) {
    const rootEl = document.getElementById('vue-devops-simulator-root');
    if (!rootEl) {
      if (retries > 0) setTimeout(() => initVueMicroApp(retries - 1), 100);
      return;
    }

    // Check if Vue 3 is available
    if (typeof Vue !== 'undefined' && Vue.createApp) {
      try {
        mountVue3App(rootEl);
      } catch (err) {
        console.warn('Vue 3 mount exception, using interactive fallback:', err);
        mountFallbackSimulator(rootEl);
      }
    } else if (retries > 0) {
      setTimeout(() => initVueMicroApp(retries - 1), 100);
    } else {
      console.warn('Vue 3 runtime not detected, mounting resilient micro-app engine');
      mountFallbackSimulator(rootEl);
    }
  }

  // Pure Vue 3 Composition API Implementation
  function mountVue3App(rootEl) {
    const { createApp, ref, reactive, computed } = Vue;

    const App = {
      template: `
        <div class="glass-card p-6 md:p-8 rounded-2xl border border-white/10 relative overflow-hidden">
          <!-- Architecture Tag -->
          <div class="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
            <div class="flex items-center gap-3">
              <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                VUE 3 MICRO-FRONTEND ACTIVE
              </span>
              <span class="text-xs text-gray-400 hidden sm:inline font-mono">
                Decoupled Architecture • Vue 3 Composition API
              </span>
            </div>
            <div class="flex items-center gap-2">
              <button 
                @click="activeTab = 'pipeline'"
                :class="activeTab === 'pipeline' ? 'bg-[#3867FF] text-white shadow-lg shadow-[#3867FF]/30' : 'bg-white/5 text-gray-400 hover:text-white'"
                class="px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-200">
                CI/CD Pipeline
              </button>
              <button 
                @click="activeTab = 'topology'"
                :class="activeTab === 'topology' ? 'bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/30' : 'bg-white/5 text-gray-400 hover:text-white'"
                class="px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-200">
                Cluster Topology
              </button>
            </div>
          </div>

          <!-- TAB 1: CI/CD PIPELINE RUNNER -->
          <div v-if="activeTab === 'pipeline'" class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 class="text-xl font-bold font-heading text-white flex items-center gap-2">
                  <span>VAERDIA DevSecOps Pipeline Runner</span>
                  <span class="text-xs font-mono font-normal text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">v2.4.0</span>
                </h3>
                <p class="text-sm text-gray-400 mt-1">
                  Automated verification gate containerizing 9 microservices with SonarQube SAST & Trivy security scanning.
                </p>
              </div>
              <div class="flex items-center gap-3">
                <button 
                  @click="triggerPipeline"
                  :disabled="isRunning"
                  :class="isRunning ? 'opacity-50 cursor-not-allowed bg-blue-600' : 'bg-gradient-to-r from-[#3867FF] to-[#8B5CF6] hover:brightness-110 shadow-lg shadow-[#3867FF]/25'"
                  class="px-5 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center gap-2 transition-all duration-200">
                  <span v-if="isRunning" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span v-else>▶</span>
                  <span>{{ isRunning ? 'Pipeline Executing...' : 'Run CI/CD Pipeline' }}</span>
                </button>
                <button 
                  @click="resetPipeline"
                  :disabled="isRunning"
                  class="px-3 py-2.5 rounded-xl text-xs font-mono text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors">
                  Reset
                </button>
              </div>
            </div>

            <!-- Pipeline Progress Bar -->
            <div class="space-y-2">
              <div class="flex justify-between text-xs font-mono text-gray-400">
                <span>STAGE COMPLETION: {{ completedCount }}/{{ stages.length }} STAGES</span>
                <span :class="pipelineStatusClass">{{ overallStatus }}</span>
              </div>
              <div class="w-full h-2.5 rounded-full bg-white/5 overflow-hidden p-0.5 border border-white/10">
                <div 
                  class="h-full rounded-full bg-gradient-to-r from-[#3867FF] via-[#00F0FF] to-[#8B5CF6] transition-all duration-300"
                  :style="{ width: progressPercent + '%' }">
                </div>
              </div>
            </div>

            <!-- Interactive Pipeline Stages Grid -->
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              <div 
                v-for="(stage, idx) in stages" 
                :key="stage.id"
                @click="selectedStage = stage"
                :class="[
                  stage.status === 'running' ? 'border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/20' : 
                  stage.status === 'success' ? 'border-emerald-500/50 bg-emerald-500/5' : 
                  'border-white/10 bg-white/[0.02]',
                  selectedStage && selectedStage.id === stage.id ? 'ring-2 ring-[#3867FF]' : ''
                ]"
                class="p-3 rounded-xl border transition-all duration-200 cursor-pointer hover:border-white/30 flex flex-col justify-between h-28">
                <div>
                  <div class="flex items-center justify-between text-xs font-mono mb-1">
                    <span class="text-gray-400">0{{ idx + 1 }}</span>
                    <span :class="getStatusBadgeClass(stage.status)">
                      {{ stage.status.toUpperCase() }}
                    </span>
                  </div>
                  <div class="font-semibold text-xs text-white leading-tight mt-1 line-clamp-2">
                    {{ stage.name }}
                  </div>
                </div>
                <div class="text-[10px] font-mono text-gray-400 pt-2 border-t border-white/5 flex justify-between">
                  <span>{{ stage.tool }}</span>
                  <span v-if="stage.duration">{{ stage.duration }}</span>
                </div>
              </div>
            </div>

            <!-- Live Streaming Build Console -->
            <div class="rounded-xl bg-[#05070d] border border-white/10 p-4 font-mono text-xs">
              <div class="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-gray-400">
                <div class="flex items-center gap-2">
                  <span class="w-3 h-3 rounded-full bg-red-500/80"></span>
                  <span class="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                  <span class="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                  <span class="ml-2 text-white font-medium">pipeline-runner-stdout.log</span>
                </div>
                <span class="text-[11px] text-gray-500">Live Telemetry Stream</span>
              </div>
              <div class="space-y-1.5 max-h-40 overflow-y-auto cyber-scrollbar text-gray-300">
                <div v-for="(log, i) in terminalLogs" :key="i" class="flex gap-2 leading-relaxed">
                  <span class="text-gray-600 select-none">[{{ log.time }}]</span>
                  <span :class="log.levelClass">{{ log.text }}</span>
                </div>
                <div v-if="isRunning" class="text-cyan-400 flex items-center gap-2 pt-1 animate-pulse">
                  <span>▶</span> Processing next automation trigger...
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 2: CLOUD CLUSTER TOPOLOGY -->
          <div v-else class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 class="text-xl font-bold font-heading text-white">
                  Event-Driven Microservices Cluster Topology
                </h3>
                <p class="text-sm text-gray-400 mt-1">
                  Inspect live health, latency metrics, and network traffic across Mahdi's distributed architecture.
                </p>
              </div>
              <div class="text-xs font-mono text-emerald-400 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                ● 6 / 6 NODES HEALTHY
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div 
                v-for="node in topologyNodes" 
                :key="node.id"
                @click="selectedNode = node"
                :class="selectedNode && selectedNode.id === node.id ? 'border-[#3867FF] bg-[#3867FF]/10 shadow-lg shadow-[#3867FF]/20 ring-1 ring-[#3867FF]' : 'border-white/10 bg-white/[0.02] hover:border-white/20'"
                class="p-4 rounded-xl border transition-all duration-200 cursor-pointer">
                <div class="flex items-center justify-between mb-3">
                  <span class="text-xs font-mono px-2 py-0.5 rounded bg-white/10 text-cyan-300">{{ node.type }}</span>
                  <span class="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    {{ node.status }}
                  </span>
                </div>
                <h4 class="font-bold text-white text-base">{{ node.name }}</h4>
                <p class="text-xs text-gray-400 mt-1">{{ node.role }}</p>
                
                <div class="mt-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-xs font-mono">
                  <div>
                    <span class="text-gray-500 block text-[10px]">LATENCY</span>
                    <span class="text-white font-semibold">{{ node.latency }}</span>
                  </div>
                  <div>
                    <span class="text-gray-500 block text-[10px]">THROUGHPUT</span>
                    <span class="text-white font-semibold">{{ node.throughput }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Selected Node Telemetry Details -->
            <div v-if="selectedNode" class="glass-card p-5 rounded-xl border border-white/10 bg-[#080B14]/80">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h4 class="font-bold text-white text-sm flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-[#3867FF]"></span>
                  <span>Node Telemetry: {{ selectedNode.name }}</span>
                </h4>
                <span class="text-xs font-mono text-gray-400">Port: {{ selectedNode.port }} • Tech: {{ selectedNode.tech }}</span>
              </div>
              <p class="text-xs text-gray-300 leading-relaxed mb-4">{{ selectedNode.details }}</p>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                <div class="p-2.5 rounded-lg bg-white/5 border border-white/5">
                  <span class="text-gray-400 block text-[10px]">CONTAINER CPU</span>
                  <span class="text-emerald-400 font-bold text-sm">{{ selectedNode.cpu }}</span>
                </div>
                <div class="p-2.5 rounded-lg bg-white/5 border border-white/5">
                  <span class="text-gray-400 block text-[10px]">MEMORY RSS</span>
                  <span class="text-cyan-400 font-bold text-sm">{{ selectedNode.memory }}</span>
                </div>
                <div class="p-2.5 rounded-lg bg-white/5 border border-white/5">
                  <span class="text-gray-400 block text-[10px]">ACTIVE CONNS</span>
                  <span class="text-purple-400 font-bold text-sm">{{ selectedNode.connections }}</span>
                </div>
                <div class="p-2.5 rounded-lg bg-white/5 border border-white/5">
                  <span class="text-gray-400 block text-[10px]">HEALTH PROBE</span>
                  <span class="text-emerald-400 font-bold text-sm">HTTP 200 OK</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `,
      setup() {
        const activeTab = ref('pipeline');
        const isRunning = ref(false);

        const stages = reactive([
          { id: 1, name: "Lint & Unit Testing", tool: "Jest / PyTest", status: "idle", duration: null },
          { id: 2, name: "SonarQube SAST Audit", tool: "SonarQube", status: "idle", duration: null },
          { id: 3, name: "Multi-Stage Docker Build", tool: "Docker Buildx", status: "idle", duration: null },
          { id: 4, name: "Trivy Container Scan", tool: "Trivy Scanner", status: "idle", duration: null },
          { id: 5, name: "Kafka & Redis Sync", tool: "Event Mesh", status: "idle", duration: null },
          { id: 6, name: "K8s Zero-Downtime Deploy", tool: "AWS EKS", status: "idle", duration: null }
        ]);

        const selectedStage = ref(stages[0]);

        const terminalLogs = ref([
          { time: "09:50:12", text: "CI/CD Orchestrator initialized. Microservices stack ready for trigger.", levelClass: "text-gray-400" },
          { time: "09:50:14", text: "Verified Docker daemon & Kubernetes cluster credentials [AWS-US-EAST-1].", levelClass: "text-gray-400" }
        ]);

        const topologyNodes = ref([
          {
            id: 'gateway',
            name: 'Spring Boot 3 API Gateway',
            type: 'GATEWAY',
            role: 'Edge routing & Keycloak JWT Authentication',
            tech: 'Spring Cloud Gateway / Java 17',
            status: 'ONLINE',
            latency: '2.4 ms',
            throughput: '1,420 rps',
            port: '8080',
            cpu: '14.2%',
            memory: '312 MB',
            connections: '428',
            details: 'Handles all external client requests, verifies Keycloak OAuth2 tokens, applies rate limiting, and forwards to downstream microservices.'
          },
          {
            id: 'ocr-ai',
            name: 'FastAPI OCR & AI Microservice',
            type: 'AI WORKER',
            role: 'Hospital predictive model & document extraction',
            tech: 'Python FastAPI / Hugging Face',
            status: 'ONLINE',
            latency: '18.6 ms',
            throughput: '340 rps',
            port: '8000',
            cpu: '28.5%',
            memory: '780 MB',
            connections: '112',
            details: 'Extracts patient clinical data from unstructured documents and calculates readmission risk probability scores in real time.'
          },
          {
            id: 'kafka',
            name: 'Apache Kafka Event Broker',
            type: 'EVENT STREAM',
            role: 'Asynchronous event streaming & queue orchestration',
            tech: 'Kafka 3.4 / 3 Partitions',
            status: 'ONLINE',
            latency: '0.8 ms',
            throughput: '8,500 msg/s',
            port: '9092',
            cpu: '8.4%',
            memory: '512 MB',
            connections: '34',
            details: 'Decoupled event pipeline facilitating high-throughput messaging between hospital microservices without point-to-point coupling.'
          },
          {
            id: 'redis',
            name: 'Redis In-Memory Cache',
            type: 'CACHE',
            role: 'Sub-millisecond clinical record caching & session store',
            tech: 'Redis 7.2 Alpine',
            status: 'ONLINE',
            latency: '0.4 ms',
            throughput: '12,400 ops/s',
            port: '6379',
            cpu: '4.1%',
            memory: '190 MB',
            connections: '88',
            details: 'Delivers 99.8% cache hit ratio on frequently requested hospital and patient dashboard metrics.'
          },
          {
            id: 'postgres',
            name: 'PostgreSQL Primary Cluster',
            type: 'RELATIONAL DB',
            role: 'JPA/Hibernate medical records & transactional ledger',
            tech: 'PostgreSQL 15 / JPA',
            status: 'ONLINE',
            latency: '3.1 ms',
            throughput: '980 tps',
            port: '5432',
            cpu: '18.9%',
            memory: '940 MB',
            connections: '64',
            details: 'ACID-compliant relational database with HIPAA security standards, indexing, and automated daily backup snapshots.'
          },
          {
            id: 'mongo',
            name: 'MongoDB Document Store',
            type: 'NOSQL DB',
            role: 'Unstructured medical telemetry & audit logs',
            tech: 'MongoDB 6.0 ReplicaSet',
            status: 'ONLINE',
            latency: '2.8 ms',
            throughput: '1,150 ops/s',
            port: '27017',
            cpu: '11.3%',
            memory: '640 MB',
            connections: '45',
            details: 'High-flexibility JSON document store retaining OCR extraction outputs and granular system audit logs.'
          }
        ]);

        const selectedNode = ref(topologyNodes.value[0]);

        const completedCount = computed(() => {
          return stages.filter(s => s.status === 'success').length;
        });

        const progressPercent = computed(() => {
          return Math.round((completedCount.value / stages.length) * 100);
        });

        const overallStatus = computed(() => {
          if (isRunning.value) return "IN PROGRESS";
          if (completedCount.value === stages.length) return "ALL GATES PASSED (100%)";
          if (completedCount.value > 0) return "PAUSED / READY";
          return "READY TO TRIGGER";
        });

        const pipelineStatusClass = computed(() => {
          if (completedCount.value === stages.length) return "text-emerald-400 font-bold";
          if (isRunning.value) return "text-cyan-400 font-bold animate-pulse";
          return "text-gray-400";
        });

        function getStatusBadgeClass(status) {
          switch (status) {
            case 'success':
              return 'text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded';
            case 'running':
              return 'text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded animate-pulse';
            default:
              return 'text-gray-500 bg-white/5 px-1.5 py-0.5 rounded';
          }
        }

        function addLog(text, levelClass = "text-gray-300") {
          const now = new Date();
          const time = now.toTimeString().split(' ')[0];
          terminalLogs.value.push({ time, text, levelClass });
          if (terminalLogs.value.length > 25) {
            terminalLogs.value.shift();
          }
        }

        async function triggerPipeline() {
          if (isRunning.value) return;
          isRunning.value = true;

          if (window.SoundFX) {
            window.SoundFX.playClick();
          }

          resetPipeline();
          addLog("=== INITIATING VAERDIA CI/CD PIPELINE DISPATCH ===", "text-cyan-400 font-bold");

          for (let i = 0; i < stages.length; i++) {
            const stage = stages[i];
            stage.status = 'running';
            selectedStage.value = stage;

            if (window.SoundFX) {
              window.SoundFX.playPipelineStep();
            }

            addLog(`Triggering Stage 0${stage.id}: [${stage.name}] using ${stage.tool}...`, "text-cyan-300");

            // Simulate realistic stage execution
            const durationMs = 1200 + Math.random() * 800;
            await new Promise(r => setTimeout(r, durationMs));

            stage.status = 'success';
            stage.duration = (durationMs / 1000).toFixed(1) + 's';

            if (stage.id === 2) {
              addLog(`✓ SonarQube Quality Gate PASSED: 0 Vulnerabilities, 0 Security Hotspots, Coverage 89.4%`, "text-emerald-400 font-bold");
            } else if (stage.id === 4) {
              addLog(`✓ Trivy Security Scan: 0 Critical CVEs, 0 High CVEs detected across 9 Docker images`, "text-emerald-400 font-bold");
            } else if (stage.id === 6) {
              addLog(`✓ Kubernetes rolling update completed successfully. 9/9 Pods Healthy in production!`, "text-emerald-400 font-bold");
            } else {
              addLog(`✓ Stage 0${stage.id} completed in ${stage.duration}.`, "text-emerald-400");
            }
          }

          isRunning.value = false;
          addLog("🎉 PIPELINE RUN SUCCEEDED: All microservices deployed and verified.", "text-emerald-300 font-bold");
          
          if (window.SoundFX) {
            window.SoundFX.playSuccess();
          }
        }

        function resetPipeline() {
          stages.forEach(s => {
            s.status = 'idle';
            s.duration = null;
          });
          selectedStage.value = stages[0];
          terminalLogs.value = [
            { time: new Date().toTimeString().split(' ')[0], text: "Pipeline state cleared. Ready for manual or automated trigger.", levelClass: "text-gray-400" }
          ];
        }

        return {
          activeTab,
          isRunning,
          stages,
          selectedStage,
          terminalLogs,
          topologyNodes,
          selectedNode,
          completedCount,
          progressPercent,
          overallStatus,
          pipelineStatusClass,
          getStatusBadgeClass,
          triggerPipeline,
          resetPipeline
        };
      }
    };

    createApp(App).mount(rootEl);
  }

  // Resilient fallback micro-app in case CDN script is unavailable
  function mountFallbackSimulator(rootEl) {
    rootEl.innerHTML = `
      <div class="glass-card p-6 md:p-8 rounded-2xl border border-white/10">
        <div class="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <span class="text-xs font-mono text-emerald-400">MICRO-FRONTEND ARCHITECTURE</span>
          </div>
          <span class="text-xs font-mono text-gray-400">Vue 3 Decoupled Module</span>
        </div>
        <h3 class="text-xl font-bold text-white mb-2">DevOps Pipeline & Cluster Simulator</h3>
        <p class="text-sm text-gray-300 mb-6">
          Containerized microservices stack running SonarQube SAST, Trivy CVE scanning, Kafka event streams, and Kubernetes production rolling deployments.
        </p>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-3 font-mono text-xs text-white">
          <div class="p-3 rounded-lg bg-white/5 border border-white/10">
            <span class="text-gray-400 block text-[10px]">STAGE 01</span>
            <span class="font-bold text-cyan-400">Jest / PyTest</span>
          </div>
          <div class="p-3 rounded-lg bg-white/5 border border-white/10">
            <span class="text-gray-400 block text-[10px]">STAGE 02</span>
            <span class="font-bold text-emerald-400">SonarQube SAST</span>
          </div>
          <div class="p-3 rounded-lg bg-white/5 border border-white/10">
            <span class="text-gray-400 block text-[10px]">STAGE 03</span>
            <span class="font-bold text-purple-400">Docker Buildx (9 Svc)</span>
          </div>
          <div class="p-3 rounded-lg bg-white/5 border border-white/10">
            <span class="text-gray-400 block text-[10px]">STAGE 04</span>
            <span class="font-bold text-emerald-400">Trivy CVE Scan</span>
          </div>
          <div class="p-3 rounded-lg bg-white/5 border border-white/10">
            <span class="text-gray-400 block text-[10px]">STAGE 05</span>
            <span class="font-bold text-blue-400">Kafka / Redis Mesh</span>
          </div>
          <div class="p-3 rounded-lg bg-white/5 border border-white/10">
            <span class="text-gray-400 block text-[10px]">STAGE 06</span>
            <span class="font-bold text-emerald-400">AWS EKS K8s Deploy</span>
          </div>
        </div>
      </div>
    `;
  }

  window.initVueMicroApp = initVueMicroApp;
})();
