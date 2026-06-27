<script setup>
import { auth, db } from '@/firebase/config'
import { collection, deleteDoc, doc, getDocs, orderBy, query } from 'firebase/firestore'
import { onMounted, ref } from 'vue'
const posts = ref([])
const fetchPosts = async () => {
  const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'))
  const snapShot = await getDocs(q)
  posts.value = snapShot.docs.map((doc) => {
    return {
      id: doc.id,
      ...doc.data(),
    }
  })
}

const deletePost = async(id) =>{
  await deleteDoc(doc(db,'posts',id))
  fetchPosts()
}
onMounted(fetchPosts)
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col justify-between"
  >
    <!-- Decorative blobs -->
    <div
      class="fixed top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse pointer-events-none"
    ></div>
    <div
      class="fixed bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse pointer-events-none"
    ></div>

    <!-- Navbar -->
    <nav class="sticky top-0 z-50 bg-white/5 backdrop-blur-xl border-b border-white/10 px-6 py-4">
      <div class="max-w-6xl mx-auto flex items-center justify-between">
        <!-- Logo -->
        <router-link to="/home" class="flex items-center gap-3">
          <div class="bg-gradient-to-br from-purple-500 to-blue-500 p-2 rounded-xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
          <span class="text-white font-bold text-xl tracking-tight">BlogSpace</span>
        </router-link>

        <!-- Nav Links -->
        <div class="hidden md:flex items-center gap-6 text-sm text-white/60">
          <router-link to="/home" class="text-white font-medium transition duration-150"
            >Home</router-link
          >
          <router-link to="/createPost" class="hover:text-white transition duration-150"
            >Create Post</router-link
          >
          <a href="#posts" class="hover:text-white transition duration-150">Articles</a>
        </div>

        <!-- Auth Buttons -->
        <div class="flex items-center gap-3">
          <p class="text-sm text-white/70 px-4 py-2">welcome {{ auth?.currentUser?.email }}</p>
          <a
            href="#"
            class="bg-white/5 hover:bg-white/10 border border-white/10 text-red-400 font-medium px-6 py-3 rounded-xl transition duration-200"
            >Log out</a
          >
        </div>
      </div>
    </nav>

    <!-- Main Content / Posts View Section -->
    <main id="posts" class="max-w-4xl w-full mx-auto px-6 py-12 relative z-10 space-y-8 flex-grow">
      <div class="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <h1 class="text-3xl font-bold text-white">Posts View</h1>
          <p class="text-white/50 text-sm mt-1">
            Explore articles with complete titles and content
          </p>
        </div>
        <router-link
          to="/createPost"
          class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg hover:shadow-purple-500/30 transition-all duration-200 flex items-center gap-2 text-sm"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
          Create Post
        </router-link>
      </div>

      <!-- Post View 1 -->
      <article
        v-for="post in posts"
        :key="post.id"
        class="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl hover:border-purple-500/30 transition duration-300 space-y-4"
      >
        <div class="flex items-center justify-between text-xs text-white/40">
          <div class="flex items-center gap-2">
            <div
              class="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold"
            >
              J
            </div>
            <span class="text-white/80 font-medium text-sm">{{ post.email }}</span>
          </div>
          <span>{{ post.createdAt.toDate().toLocaleDateString() }}</span>
        </div>

        <div>
          <h2
            class="text-2xl font-bold text-white mb-3 hover:text-purple-300 transition duration-150"
          >
            {{ post.title }}
          </h2>
          <div class="text-white/70 leading-relaxed space-y-3">
            <p>
              {{ post.content }}
            </p>
          </div>
        </div>

        <div
          class="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50"
        >
          <router-link
            to="#"
            class="hover:text-white flex items-center gap-1 font-medium transition duration-150"
          >
            Read Full Post →
          </router-link>
          <button
            @click="deletePost(post.id)"
            class="hover:text-red-500 flex items-center gap-1 font-medium transition duration-150"
          >
            Delete
          </button>
        </div>
      </article>
    </main>

    <!-- Footer -->
    <footer class="border-t border-white/10 py-8 text-center text-white/30 text-sm relative z-10">
      © 2025 BlogSpace — All rights reserved.
    </footer>
  </div>
</template>
