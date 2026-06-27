<script setup>
import { auth } from '@/firebase/config'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter()
const errMessege = ref('')

const login = async () => {
  if (email.value == null) {
    errMessege.value = 'please enter email'
    return
  }
  if (password.value == null) {
    errMessege.value = 'please enter password'
    return
  }
  if (password.value.length <= 6) {
    errMessege.value = 'password must be at least 6 characters'
    return
  }
  await signInWithEmailAndPassword(auth, email.value, password.value)
  router.push('/home')
}

</script>

<template>
  <!-- Full-page gradient background -->
  <div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
    <!-- Decorative blobs -->
    <div
      class="absolute top-0 left-0 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse">
    </div>
    <div
      class="absolute bottom-0 right-0 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse">
    </div>

    <!-- Card -->
    <div
      class="relative w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">
      <!-- Logo / Icon -->
      <div class="flex justify-center mb-6">
        <div class="bg-gradient-to-br from-purple-500 to-blue-500 p-4 rounded-2xl shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24"
            stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
      </div>

      <!-- Heading -->
      <h1 class="text-3xl font-bold text-center text-white mb-1">Welcome Back</h1>
      <p class="text-center text-white/50 text-sm mb-8">Sign in to continue to your account</p>

      <!-- Form -->
      <form @submit.prevent="login" class="space-y-5">
        <!-- Email -->
        <div class="group">
          <label class="block text-white/70 text-xs font-semibold uppercase tracking-widest mb-2" for="email">
            Email Address
          </label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-4 text-white/40">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </span>
            <input id="email" type="email" v-model="email" placeholder="you@example.com"
              class="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200" />
          </div>
        </div>

        <!-- Password -->
        <div>
          <label class="block text-white/70 text-xs font-semibold uppercase tracking-widest mb-2" for="password">
            Password
          </label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-4 text-white/40">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </span>
            <input id="password" type="password" v-model="password" placeholder="••••••••"
              class="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200" />
          </div>
        </div>

        <!-- Remember + Forgot -->
        <div class="flex items-center justify-between text-sm">
          <label class="flex items-center gap-2 text-white/60 cursor-pointer">
            <input type="checkbox" class="accent-purple-500 w-4 h-4 rounded" />
            Remember me
          </label>
          <a href="#" class="text-purple-400 hover:text-purple-300 transition duration-150">Forgot password?</a>
        </div>

        <!-- Submit Button -->
        <button type="submit"
          class="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-purple-500/30 transition-all duration-200 text-sm tracking-wide">
          Sign In
        </button>

        <!-- Divider -->
        <div class="flex items-center gap-3 my-1">
          <div class="flex-1 h-px bg-white/10"></div>
          <span class="text-white/30 text-xs">OR</span>
          <div class="flex-1 h-px bg-white/10"></div>
        </div>

        <!-- Google Button -->
        <button type="button"
          class="w-full flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 font-medium py-3 rounded-xl transition duration-200 text-sm">
          <svg class="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#EA4335"
              d="M5.27 9.76A7.08 7.08 0 0112 4.9c1.76 0 3.35.63 4.59 1.66l3.43-3.43A11.95 11.95 0 0012 1C8.03 1 4.6 3.02 2.54 6.09l2.73 3.67z" />
            <path fill="#34A853"
              d="M16.04 18.01A7.07 7.07 0 0112 19.1c-2.9 0-5.4-1.74-6.62-4.27l-2.9 3.89C4.57 21 8.04 23 12 23c3.1 0 6.02-1.15 8.21-3.21l-4.17-1.78z" />
            <path fill="#4A90D9"
              d="M20.95 12.2c0-.66-.06-1.3-.17-1.92H12v3.63h5.01a4.28 4.28 0 01-1.86 2.8l4.17 1.78c2.44-2.27 3.63-5.6 3.63-8.29z" />
            <path fill="#FBBC05"
              d="M5.38 14.83A7.1 7.1 0 014.9 12c0-.99.18-1.94.48-2.83L2.65 5.5A11.93 11.93 0 001 12c0 2.12.55 4.1 1.52 5.83l2.86-3z" />
          </svg>
          Continue with Google
        </button>
      </form>

      <!-- Register link -->
      <p class="text-center text-white/40 text-sm mt-6">
        Don't have an account?
        <a href="/register" class="text-purple-400 hover:text-purple-300 font-semibold transition duration-150">Create
          one</a>
      </p>
    </div>
  </div>
</template>
