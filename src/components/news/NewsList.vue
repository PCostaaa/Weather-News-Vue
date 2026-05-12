<script setup>
defineProps({
  articles: { type: Array, default: () => [] },
  error: { type: String, default: "" },
});

function formatPublished(dateStr) {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    const diffH = (Date.now() - d.getTime()) / 36e5;
    if (diffH < 1) {
      const mins = Math.max(1, Math.round(diffH * 60));
      return `${mins} min ago`;
    }
    if (diffH < 24) return `${Math.round(diffH)} h ago`;
    return d.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}
</script>

<template>
  <div>
    <v-alert
      v-if="error"
      type="error"
      variant="tonal"
      class="mb-4 rounded-lg"
      icon="mdi-alert-circle-outline"
    >
      {{ error }}
    </v-alert>

    <v-alert
      v-else-if="!articles.length"
      type="info"
      variant="tonal"
      class="mb-4 rounded-lg"
      icon="mdi-newspaper-remove"
    >
      No articles available right now.
    </v-alert>

    <div class="news-grid">
      <a
        v-for="(article, i) in articles"
        :key="i"
        class="article-card"
        :href="article.url"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div v-if="article.image" class="article-image">
          <img :src="article.image" :alt="article.title" loading="lazy" />
          <div class="image-overlay" />
        </div>

        <div class="article-body">
          <div class="article-meta">
            <span v-if="article.source?.name" class="source-tag">
              <v-icon icon="mdi-newspaper-variant" size="12" class="mr-1" />
              {{ article.source.name }}
            </span>
            <span v-if="article.publishedAt" class="time-tag">
              {{ formatPublished(article.publishedAt) }}
            </span>
          </div>

          <h4 class="article-title">{{ article.title }}</h4>
          <p v-if="article.description" class="article-desc">
            {{ article.description }}
          </p>

          <div class="read-more">
            Read article
            <v-icon icon="mdi-arrow-right" size="16" class="ml-1" />
          </div>
        </div>
      </a>
    </div>
  </div>
</template>

<style scoped>
.news-grid {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.article-card {
  display: flex;
  gap: 14px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(15, 23, 42, 0.06);
  border-radius: 14px;
  text-decoration: none;
  color: #0f172a;
  transition:
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.22s ease,
    border-color 0.22s ease;
  backdrop-filter: blur(8px);
}
.article-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 30px -14px rgba(31, 41, 55, 0.25);
  border-color: rgba(99, 102, 241, 0.35);
}
.article-card:hover .read-more {
  color: #6366f1;
  transform: translateX(2px);
}

.article-image {
  position: relative;
  flex: 0 0 120px;
  height: 100px;
  border-radius: 10px;
  overflow: hidden;
  background: linear-gradient(135deg, #e0e7ff, #fce7f3);
}
.article-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}
.article-card:hover .article-image img {
  transform: scale(1.06);
}
.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.15) 100%);
}

.article-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.article-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.72rem;
  margin-bottom: 6px;
  gap: 8px;
}
.source-tag {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(99, 102, 241, 0.1);
  color: #4f46e5;
  font-weight: 600;
  letter-spacing: 0.02em;
}
.time-tag {
  color: rgba(0, 0, 0, 0.5);
  font-weight: 500;
  white-space: nowrap;
}
.article-title {
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.3;
  margin: 0 0 4px;
  letter-spacing: -0.01em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.article-desc {
  font-size: 0.82rem;
  color: rgba(0, 0, 0, 0.6);
  line-height: 1.4;
  margin: 0 0 6px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.read-more {
  margin-top: auto;
  font-size: 0.78rem;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.55);
  display: inline-flex;
  align-items: center;
  transition: color 0.2s ease, transform 0.2s ease;
}

@media (max-width: 600px) {
  .article-card {
    flex-direction: column;
  }
  .article-image {
    flex: 0 0 auto;
    width: 100%;
    height: 160px;
  }
}
</style>
