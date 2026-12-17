import React from 'react'
import css from "../images/css.png"
import github from "../images/github.png"
import react from "../images/react.png"
import tailwind from "../images/tailwind.png"
import javascript from "../images/javascript.png"
import html from "../images/html.png"
import nodejs from "../images/nodejs.png"
import express from "../images/express.png"
import mongodb from "../images/mongodb.png"
import typescript from "../images/typescript.png"
import postgresql from "../images/postgresql.png"
import nextjs from "../images/nextjs.png"
import python from "../images/python.svg"
import nestjs from "../images/nestjs.svg"
import fastapi from "../images/fastapi.svg"
import openai from "../images/openai.svg"
import mysql from "../images/mysql.svg"
import supabase from "../images/supabase.svg"
import "./Skills.css"

const skills = [
  { name: "React JS", src: react },
  { name: "Next.js", src: nextjs, light: true },
  { name: "TypeScript", src: typescript },
  { name: "Javascript", src: javascript },
  { name: "HTML", src: html },
  { name: "CSS", src: css },
  { name: "Tailwind CSS", src: tailwind },
  { name: "Node.js", src: nodejs },
  { name: "Express.js", src: express },
  { name: "NestJS", src: nestjs },
  { name: "Python", src: python },
  { name: "FastAPI", src: fastapi },
  { name: "MongoDB", src: mongodb },
  { name: "PostgreSQL", src: postgresql },
  { name: "MySQL", src: mysql },
  { name: "Supabase", src: supabase },
  { name: "OpenAI / LLMs", src: openai },
  { name: "Github", src: github },
]

const mid = Math.ceil(skills.length / 2)
const rowOne = skills.slice(0, mid)
const rowTwo = skills.slice(mid)

const MarqueeRow = ({ items, reverse = false }) => {
  const loop = [...items, ...items, ...items]

  return (
    <div className={`skills-marquee ${reverse ? 'skills-marquee--reverse' : ''}`}>
      <div className='skills-marquee-track'>
        {loop.map((skill, index) => (
          <div key={`${skill.name}-${index}`} className='skills-slider-card'>
            <img
              src={skill.src}
              alt={skill.name}
              className={`skills-slider-icon ${skill.light ? 'bg-white rounded-lg p-1' : ''}`}
            />
            <p className='skills-slider-name'>{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

const Skills = () => {
  return (
    <div className='skills-section bg-black w-full text-gray-300' name="skills">
      <div className='skills-shell'>
        <div className='skills-header'>
          <p className='text-4xl font-bold inline border-b-4 border-pink-600'>Skills</p>
          <p className='pt-4 text-gray-400'>A stack built for shipping fast, scalable products</p>
        </div>

        <div className='skills-slider-stage'>
          <MarqueeRow items={rowOne} />
          <MarqueeRow items={rowTwo} reverse />
        </div>
      </div>
    </div>
  )
}

export default Skills
