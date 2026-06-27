<script setup>
import { ref } from 'vue'
import { auth } from '@/firebase/config'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'vue-router'


const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const router = useRouter();
const errMessege = ref("")

const registar = async () => {
  if (email.value == null) {
    errMessege.value = "please enter email";
    return;
  }
  if (password.value == null) {
    errMessege.value = "please enter password";
    return;
  }
  if (password.value.length <= 6) {
    errMessege.value = "password must be at least 6 characters";
    return;
  }
  if (confirmPassword.value == null) {
    errMessege.value = "please enter confirm password";
    return;
  }
  if (email.value == "" || password.value == "" || confirmPassword.value == "") {
    errMessege.value = "please enter all the feilds";
    return;
  }
  if (password.value !== confirmPassword.value) {
    errMessege.value = "passwords do not match";
    return;
  }
  await createUserWithEmailAndPassword(auth, email.value, password.value)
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
              d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
        </div>
      </div>

      <!-- Heading -->
      <h1 class="text-3xl font-bold text-center text-white mb-1">Create Account</h1>
      <p class="text-center text-white/50 text-sm mb-8">Join us today, it's free!</p>

      <!-- Form -->
      <form @submit.prevent="registar" class="space-y-5" novalidate>
        <h4 class="text-red-500 text-center">{{ errMessege }}<br></h4>
        <!-- Full Name
        <div>
          <label class="block text-white/70 text-xs font-semibold uppercase tracking-widest mb-2" for="name">
            Full Name
          </label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-4 text-white/40">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </span>
            <input id="name" v-model="name" type="text" placeholder="John Doe"
              class="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200" />
          </div>
        </div> -->

        <!-- Email -->
        <div>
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
            <input id="email" v-model="email" type="email" placeholder="you@example.com"
              class="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200" />
          </div>
          <p class="text-red-500 text-xs mt-2">{{ errMessege.email }}</p>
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
            <input id="password" v-model="password" type="password" placeholder="••••••••"
              class="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200" />
          </div>
          <p class="text-red-500 text-xs mt-2">{{ errMessege.password }}</p>
        </div>

        <!-- Confirm Password -->
        <div>
          <label class="block text-white/70 text-xs font-semibold uppercase tracking-widest mb-2"
            for="confirm-password">
            Confirm Password
          </label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-4 text-white/40">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </span>
            <input id="confirm-password" v-model="confirmPassword" type="password" placeholder="••••••••"
              class="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200" />
          </div>
        </div>



        <!-- Submit Button -->
        <button type="submit"
          class="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-purple-500/30 transition-all duration-200 text-sm tracking-wide">
          Create Account
        </button>

      </form>

      <!-- Login link -->
      <p class="text-center text-white/40 text-sm mt-6">
        Already have an account?
        <a href="/login" class="text-purple-400 hover:text-purple-300 font-semibold transition duration-150">Sign In</a>
      </p>
    </div>
  </div>
</template>
