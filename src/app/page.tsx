import React from 'react'

const page = () => {
  return (
    <div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/talha.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium text-purple-900 dark:text-purple-400">
        “MY Name is MUhammad Talha Khan i am from Pakistan i am student of class9.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-orange-500 dark:text-orange-400">
        TAlha khan
      </div>
      <div className="text-green-700 dark:text-green-500">
        class9 student
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page