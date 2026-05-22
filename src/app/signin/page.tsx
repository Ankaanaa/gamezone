'use client'
import { useState } from 'react'
// import ButtonSignOther from './otherSign/buttonSign'
// import GithubSign from './otherSign/githubSign'
import stSign from './signin.module.scss'
export default function Signin() {
  const [isRegistering, setIsRegistering] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <div className={stSign.body}>
      <div className={stSign.title}>Sign In</div>
      <div className={stSign.container}>
        <form>
          <div className={stSign.container__input}>
            <label className={stSign.clue} htmlFor=''>
              Email
              <input
                className={stSign.input}
                type='email'
                name='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label className={stSign.clue} htmlFor=''>
              Password
              <input
                className={stSign.inputTwo}
                name='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type='password'
                required
              />
            </label>
            <button className={stSign.button}>Sign In</button>
          </div>
          <div className={stSign.or}>Or</div>
        </form>
        <div className={stSign.otherSign}>
          {/* <ButtonSignOther />
					<GithubSign /> */}
        </div>
      </div>
    </div>
  )
}
