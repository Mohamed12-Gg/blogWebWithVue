<script setup>
import { auth, db } from '@/firebase/config'
import { addDoc, collection } from 'firebase/firestore';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
const title = ref('');
const content = ref('');
const router = useRouter();

const createPost = async () =>{
    await addDoc(collection(db, 'posts'),{
        title: title.value,
        content: content.value,
        autherId: auth.currentUser.uid,
        email: auth.currentUser.email,
        createdAt: new Date(),
    })
    router.push('/home')
}

</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col justify-between">

    <!-- Decorative blobs -->
    <div class="fixed top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse pointer-events-none"></div>
    <div class="fixed bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse pointer-events-none"></div>

    <!-- Navbar -->
    <nav class="sticky top-0 z-50 bg-white/5 backdrop-blur-xl border-b border-white/10 px-6 py-4">
      <div class="max-w-6xl mx-auto flex items-center justify-between">

        <!-- Logo -->
        <router-link to="/home" class="flex items-center gap-3">
          <div class="bg-gradient-to-br from-purple-500 to-blue-500 p-2 rounded-xl">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span class="text-white font-bold text-xl tracking-tight">BlogSpace</span>
        </router-link>

        <!-- Nav Links -->
        <div class="hidden md:flex items-center gap-6 text-sm text-white/60">
          <router-link to="/home" class="hover:text-white transition duration-150">Home</router-link>
          <router-link to="/createPost" class="text-white font-medium transition duration-150">Create Post</router-link>
          <a href="#" class="hover:text-white transition duration-150">Articles</a>
        </div>

        <!-- Auth Buttons -->
        <div class="flex items-center gap-3">
          <p class="text-sm text-white/70 px-4 py-2">welcome {{ auth?.currentUser?.email }}</p>
          <a href="#" class="bg-white/5 hover:bg-white/10 border border-white/10 text-red-400 font-medium px-6 py-3 rounded-xl transition duration-200">Log out</a>
        </div>

      </div>
    </nav>

    <!-- Main Content / Form Section -->
    <main class="flex-grow flex items-center justify-center px-6 py-12 relative z-10">
      <div class="max-w-xl w-full bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">

        <div class="text-center mb-8">
          <span class="inline-block bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            ✨ Create Content
          </span>
          <h2 class="text-3xl font-bold text-white">
            Publish a <span class="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">New Article</span>
          </h2>
        </div>

        <form @submit.prevent="createPost" class="space-y-6">
          <div>
            <label for="title" class="block text-sm font-medium text-white/70 mb-2">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              v-model="title"
              placeholder="Enter post title..."
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition duration-200"
            />
          </div>

          <div>
            <label for="content" class="block text-sm font-medium text-white/70 mb-2">Content</label>
            <textarea
              id="content"
              name="content"
              v-model="content"
              rows="6"
              placeholder="Write your post content here..."
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition duration-200 resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            class="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-purple-500/30 transition-all duration-200"
          >
            Create Post
          </button>
        </form>
      </div>
    </main>

    <!-- Footer -->
    <footer class="border-t border-white/10 py-8 text-center text-white/30 text-sm relative z-10">
      © 2025 BlogSpace — All rights reserved.
    </footer>

  </div>
</template>


