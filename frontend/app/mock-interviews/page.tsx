'use client';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Bell,
  Briefcase, Check, CheckCircle2, ChevronRight, CircleHelp, Clock3, Code2,
  FileText, Home, LogOut, Menu, MessageCircle, Mic, MicOff,
  Play, RotateCcw, Search, Send, Settings, ShieldCheck, Sparkles,
  UserRound, Video, VideoOff, Volume2, X, Brain, LayoutDashboard
} from 'lucide-react';
import {
  practiceRolesByCompany,
  roleInterviewProfiles,
  type PracticeRole,
} from './role-config';

type RoundType =
  | 'aptitude'
  | 'coding'
  | 'system'
  | 'technical'
  | 'behavioral'
  | 'communication';

type Stage = 'companies' | 'roles' | 'rounds' | 'interview' | 'result';

type InterviewerStatus = 'idle' | 'speaking' | 'listening' | 'evaluating' | 'feedback';

type Question = {
  id: string;
  question: string;
  options?: string[];
  answer?: number;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
};

type CodingProblem = {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  starter: string;
  expected: string;
  tests: { input: string; output: string }[];
};

type RoundConfig = {
  type: RoundType;
  title: string;
  description: string;
  duration: number;
};

type CompanyConfig = {
  name: string;
  short: string;
  logoClass: string;
  rounds: RoundConfig[];
};

const companies: CompanyConfig[] = [
  {
    name: 'Google', short: 'G', logoClass: 'from-blue-600 to-red-500',
    rounds: [
      { type: 'system', title: 'Problem Solving / DSA', description: 'Algorithmic problem solving and structured reasoning.', duration: 20 },
      { type: 'coding', title: 'Coding Round', description: 'Three coding problems: Easy, Medium and Hard.', duration: 35 },
      { type: 'system', title: 'System Design', description: 'Design a scalable software system from requirements.', duration: 20 },
      { type: 'technical', title: 'Technical Interview', description: 'AI-led CS fundamentals, projects and technical follow-ups.', duration: 15 },
      { type: 'behavioral', title: 'Behavioral / Googleyness', description: 'AI-led experience, teamwork and situational questions.', duration: 10 },
      { type: 'communication', title: 'Communication Feedback', description: 'Communication clarity, structure and confidence feedback.', duration: 5 },
    ],
  },
  {
    name: 'Amazon', short: 'A', logoClass: 'from-orange-500 to-yellow-500',
    rounds: [
      { type: 'aptitude', title: 'Aptitude / Problem Solving', description: '10+ numerical and logical problem-solving questions.', duration: 15 },
      { type: 'coding', title: 'Coding Assessment', description: 'Three coding problems: Easy, Medium and Hard.', duration: 35 },
      { type: 'system', title: 'System Design', description: 'Design a scalable service and explain trade-offs.', duration: 20 },
      { type: 'technical', title: 'Technical Interview', description: 'AI-led programming, CS fundamentals and projects.', duration: 15 },
      { type: 'behavioral', title: 'Leadership / Behavioral Interview', description: 'AI-led leadership-principle style situations.', duration: 10 },
      { type: 'communication', title: 'Communication Feedback', description: 'Clarity, confidence and answer structure feedback.', duration: 5 },
    ],
  },
  {
    name: 'Microsoft', short: 'M', logoClass: 'from-blue-600 to-cyan-500',
    rounds: [
      { type: 'system', title: 'Problem Solving', description: 'Algorithmic reasoning and problem decomposition.', duration: 20 },
      { type: 'coding', title: 'Coding Round', description: 'Three coding problems: Easy, Medium and Hard.', duration: 35 },
      { type: 'system', title: 'Design / System Design', description: 'Architecture and object/system design discussion.', duration: 20 },
      { type: 'technical', title: 'Testing & Debugging', description: 'Find bugs, reason about edge cases and testing strategy.', duration: 15 },
      { type: 'technical', title: 'Technical Interview', description: 'AI-led CS fundamentals, projects and technical follow-ups.', duration: 15 },
      { type: 'behavioral', title: 'Behavioral / Communication', description: 'AI-led collaboration and workplace scenarios.', duration: 10 },
    ],
  },
  {
    name: 'TCS', short: 'T', logoClass: 'from-blue-700 to-indigo-500',
    rounds: [
      { type: 'aptitude', title: 'Numerical Ability', description: '10+ timed numerical ability questions.', duration: 12 },
      { type: 'aptitude', title: 'Verbal Ability', description: '10+ vocabulary, grammar and comprehension questions.', duration: 12 },
      { type: 'aptitude', title: 'Reasoning Ability', description: '10+ logical and analytical reasoning questions.', duration: 12 },
      { type: 'coding', title: 'Advanced Coding', description: 'Three coding problems: Easy, Medium and Hard.', duration: 35 },
      { type: 'technical', title: 'Technical Interview', description: 'AI-led programming, DBMS, OOP and project questions.', duration: 15 },
      { type: 'behavioral', title: 'HR Interview', description: 'AI-led motivation, teamwork and career questions.', duration: 10 },
      { type: 'communication', title: 'Communication Feedback', description: 'Clarity, fluency and answer-structure feedback.', duration: 5 },
    ],
  },
  {
    name: 'Infosys', short: 'I', logoClass: 'from-blue-600 to-violet-500',
    rounds: [
      { type: 'aptitude', title: 'Aptitude', description: '10+ numerical and analytical questions.', duration: 15 },
      { type: 'aptitude', title: 'Logical Reasoning', description: '10+ logic and pattern questions.', duration: 15 },
      { type: 'coding', title: 'Coding Round 1', description: 'Three coding problems: Easy, Medium and Hard.', duration: 35 },
      { type: 'coding', title: 'Coding Round 2', description: 'A second unique three-problem coding set.', duration: 35 },
      { type: 'technical', title: 'Technical Interview', description: 'AI-led core CS and project discussion.', duration: 15 },
      { type: 'behavioral', title: 'HR / Behavioral Interview', description: 'AI-led behavioral and career questions.', duration: 10 },
      { type: 'communication', title: 'Communication Feedback', description: 'Communication quality and confidence feedback.', duration: 5 },
    ],
  },
  {
    name: 'Accenture', short: 'A', logoClass: 'from-violet-600 to-fuchsia-500',
    rounds: [
      { type: 'aptitude', title: 'Cognitive / Aptitude', description: '10+ numerical, analytical and cognitive questions.', duration: 15 },
      { type: 'aptitude', title: 'Logical Reasoning', description: '10+ logical reasoning questions.', duration: 12 },
      { type: 'coding', title: 'Technical / Coding Assessment', description: 'Three coding problems: Easy, Medium and Hard.', duration: 35 },
      { type: 'technical', title: 'Technical Interview', description: 'AI-led technology, projects and problem-solving questions.', duration: 15 },
      { type: 'behavioral', title: 'Communication / Behavioral Interview', description: 'AI-led communication and workplace situations.', duration: 10 },
      { type: 'communication', title: 'Communication Feedback', description: 'Clarity, confidence and structure feedback.', duration: 5 },
    ],
  },
  {
    name: 'Wipro', short: 'W', logoClass: 'from-purple-600 to-pink-500',
    rounds: [
      { type: 'aptitude', title: 'Aptitude', description: '10+ quantitative aptitude questions.', duration: 12 },
      { type: 'aptitude', title: 'Logical Reasoning', description: '10+ logical reasoning questions.', duration: 12 },
      { type: 'aptitude', title: 'Verbal Ability', description: '10+ verbal ability questions.', duration: 12 },
      { type: 'coding', title: 'Coding Round', description: 'Three coding problems: Easy, Medium and Hard.', duration: 35 },
      { type: 'technical', title: 'Technical Interview', description: 'AI-led programming and core CS questions.', duration: 15 },
      { type: 'behavioral', title: 'HR Interview', description: 'AI-led behavioral and workplace questions.', duration: 10 },
      { type: 'communication', title: 'Communication Feedback', description: 'Communication feedback and improvement points.', duration: 5 },
    ],
  },
  {
    name: 'Cognizant', short: 'C', logoClass: 'from-blue-600 to-teal-500',
    rounds: [
      { type: 'aptitude', title: 'Aptitude', description: '10+ numerical and analytical questions.', duration: 12 },
      { type: 'aptitude', title: 'Logical Reasoning', description: '10+ reasoning questions.', duration: 12 },
      { type: 'coding', title: 'Technical / Coding Assessment', description: 'Three coding problems: Easy, Medium and Hard.', duration: 35 },
      { type: 'communication', title: 'Communication Round', description: 'AI-led spoken response and communication practice.', duration: 10 },
      { type: 'technical', title: 'Technical Interview', description: 'AI-led technical and project questions.', duration: 15 },
      { type: 'behavioral', title: 'HR / Behavioral Interview', description: 'AI-led HR and situational questions.', duration: 10 },
    ],
  },
  {
    name: 'Flipkart', short: 'F', logoClass: 'from-yellow-400 to-blue-600',
    rounds: [
      { type: 'system', title: 'DSA / Problem Solving', description: 'Algorithmic problem solving and reasoning.', duration: 20 },
      { type: 'coding', title: 'Machine Coding', description: 'Three coding problems with increasing difficulty.', duration: 40 },
      { type: 'system', title: 'System Design', description: 'Design an e-commerce style scalable system.', duration: 25 },
      { type: 'technical', title: 'Technical Interview', description: 'AI-led technical and project discussion.', duration: 15 },
      { type: 'behavioral', title: 'Behavioral / Culture Fit', description: 'AI-led teamwork, ownership and culture questions.', duration: 10 },
      { type: 'communication', title: 'Communication Feedback', description: 'Communication clarity and structure feedback.', duration: 5 },
    ],
  },
  {
    name: 'Deloitte', short: 'D', logoClass: 'from-green-600 to-emerald-500',
    rounds: [
      { type: 'aptitude', title: 'Aptitude', description: '10+ numerical and quantitative questions.', duration: 12 },
      { type: 'aptitude', title: 'Logical / Critical Reasoning', description: '10+ reasoning and critical-thinking questions.', duration: 15 },
      { type: 'system', title: 'Case / Problem Solving', description: 'Structured business case and problem-solving exercise.', duration: 20 },
      { type: 'technical', title: 'Technical Interview', description: 'AI-led technology and project questions.', duration: 15 },
      { type: 'behavioral', title: 'Behavioral / Managerial Interview', description: 'AI-led situational and managerial questions.', duration: 10 },
      { type: 'communication', title: 'Communication Feedback', description: 'Clarity, confidence and structure feedback.', duration: 5 },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Question banks. IDs are global so localStorage can prevent the same */
/* question from being selected for another company.                  */
/* ------------------------------------------------------------------ */

const aptitudeBank: Question[] = [
  { id:'apt-01', question:'A train travels 240 km in 4 hours. What is its average speed?', options:['40 km/h','50 km/h','60 km/h','80 km/h'], answer:2 },
  { id:'apt-02', question:'A product costs ₹800 and is sold at a 15% discount. What is the selling price?', options:['₹650','₹680','₹700','₹720'], answer:1 },
  { id:'apt-03', question:'Find the next number: 2, 6, 12, 20, 30, ?', options:['36','40','42','44'], answer:2 },
  { id:'apt-04', question:'If 5 developers finish a task in 12 days, how many developer-days are required?', options:['17','50','60','72'], answer:2 },
  { id:'apt-05', question:'A number is increased by 20% and then decreased by 20%. What is the net change?', options:['No change','4% decrease','4% increase','2% decrease'], answer:1 },
  { id:'apt-06', question:'The ratio of boys to girls is 3:5. If there are 24 boys, how many girls are there?', options:['32','36','40','45'], answer:2 },
  { id:'apt-07', question:'A can finish a task in 10 days and B in 15 days. Working together, how long will they take?', options:['5 days','6 days','7.5 days','8 days'], answer:1 },
  { id:'apt-08', question:'What is 35% of 480?', options:['148','158','168','178'], answer:2 },
  { id:'apt-09', question:'If x + 7 = 19, what is 3x?', options:['30','36','42','48'], answer:2 },
  { id:'apt-10', question:'A car covers 180 km at 60 km/h. How long does the journey take?', options:['2 hours','3 hours','4 hours','5 hours'], answer:1 },
  { id:'apt-11', question:'The average of 12, 18, 20 and 30 is:', options:['18','20','22','24'], answer:1 },
  { id:'apt-12', question:'A shopkeeper buys an item for ₹500 and makes a 20% profit. What is the selling price?', options:['₹550','₹580','₹600','₹620'], answer:2 },
  { id:'apt-13', question:'Find the missing number: 3, 9, 27, 81, ?', options:['162','216','243','324'], answer:2 },
  { id:'apt-14', question:'If 8 workers complete a job in 15 days, how many days would 12 workers take at the same rate?', options:['8','10','12','14'], answer:1 },
  { id:'apt-15', question:'A class has 40 students and 25% are absent. How many are present?', options:['25','28','30','32'], answer:2 },
  { id:'apt-16', question:'What is the simple interest on ₹10,000 at 8% per year for 2 years?', options:['₹800','₹1,200','₹1,600','₹2,000'], answer:2 },
  { id:'apt-17', question:'If 4 pens cost ₹60, what is the cost of 10 pens at the same rate?', options:['₹120','₹140','₹150','₹160'], answer:2 },
  { id:'apt-18', question:'A number is divisible by both 3 and 5. Which could be the number?', options:['34','45','52','68'], answer:1 },
  { id:'apt-19', question:'A meeting starts at 10:35 AM and lasts 1 hour 45 minutes. When does it end?', options:['12:10 PM','12:20 PM','12:30 PM','12:40 PM'], answer:1 },
  { id:'apt-20', question:'What is the probability of getting an even number when a fair die is rolled?', options:['1/6','1/3','1/2','2/3'], answer:2 },
  { id:'apt-21', question:'If 2x - 5 = 17, what is x?', options:['9','10','11','12'], answer:2 },
  { id:'apt-22', question:'A 25% increase changes a salary to ₹50,000. What was the original salary?', options:['₹35,000','₹40,000','₹42,500','₹45,000'], answer:1 },
  { id:'apt-23', question:'Find the next number: 5, 10, 20, 40, ?', options:['60','70','80','90'], answer:2 },
  { id:'apt-24', question:'A 120 m long train crosses a pole in 6 seconds. What is its speed?', options:['15 m/s','20 m/s','25 m/s','30 m/s'], answer:1 },
  { id:'apt-25', question:'If 30% of a number is 45, what is the number?', options:['120','135','150','180'], answer:2 },
  { id:'apt-26', question:'The LCM of 6 and 8 is:', options:['12','18','24','48'], answer:2 },
  { id:'apt-27', question:'A box contains 5 red and 5 blue balls. What is the probability of picking a red ball?', options:['1/5','1/4','1/2','3/4'], answer:2 },
  { id:'apt-28', question:'If 7 machines produce 700 units in one hour, how many units does each machine produce per hour?', options:['70','80','90','100'], answer:3 },
  { id:'apt-29', question:'A person walks 5 km east and then 5 km west. What is the displacement?', options:['0 km','5 km','10 km','25 km'], answer:0 },
  { id:'apt-30', question:'What is 12.5% of 640?', options:['60','70','80','90'], answer:2 },
  { id:'apt-31', question:'A database backup takes 30 minutes. If it is optimized by 20%, how long does it take?', options:['20 min','24 min','25 min','26 min'], answer:1 },
  { id:'apt-32', question:'A team has 18 members. One-third are developers. How many developers are there?', options:['4','6','8','9'], answer:1 },
  { id:'apt-33', question:'If a sequence increases by 7 each time, what comes after 19?', options:['24','25','26','27'], answer:2 },
  { id:'apt-34', question:'What is the HCF of 18 and 24?', options:['3','6','9','12'], answer:1 },
  { id:'apt-35', question:'A ₹2,000 item has 10% GST added. What is the final price?', options:['₹2,020','₹2,100','₹2,200','₹2,250'], answer:2 },
  { id:'apt-36', question:'If 60% of 250 students passed, how many passed?', options:['125','140','150','160'], answer:2 },
  { id:'apt-37', question:'A clock gains 5 minutes every hour. How many minutes does it gain in 6 hours?', options:['20','25','30','35'], answer:2 },
  { id:'apt-38', question:'The perimeter of a square is 48 cm. What is the side length?', options:['8 cm','10 cm','12 cm','16 cm'], answer:2 },
  { id:'apt-39', question:'If 3 notebooks cost ₹90, what is the cost of 7 notebooks?', options:['₹180','₹200','₹210','₹240'], answer:2 },
  { id:'apt-40', question:'What is the next number: 1, 4, 9, 16, 25, ?', options:['30','32','36','40'], answer:2 },
];

const codingBank: CodingProblem[] = [
  {
    id:'code-01', title:'Two Sum', difficulty:'Easy',
    description:'Given an array of integers and a target, return the indices of two numbers whose sum equals the target.',
    starter:'function twoSum(nums, target) {\n  // Write your solution here\n}',
    expected:'twoSum', tests:[{input:'[2,7,11,15], 9',output:'[0,1]'},{input:'[3,2,4], 6',output:'[1,2]'}]
  },
  {
    id:'code-02', title:'Reverse String', difficulty:'Easy',
    description:'Write a function that returns the reverse of a given string.',
    starter:'function reverseString(str) {\n  // Write your solution here\n}',
    expected:'reverseString', tests:[{input:'"hello"',output:'"olleh"'},{input:'"code"',output:'"edoc"'}]
  },
  {
    id:'code-03', title:'Find Maximum', difficulty:'Easy',
    description:'Write a function that returns the largest number in an integer array.',
    starter:'function findMax(nums) {\n  // Write your solution here\n}',
    expected:'findMax', tests:[{input:'[3,8,2,9]',output:'9'},{input:'[-4,-1,-7]',output:'-1'}]
  },
  {
    id:'code-04', title:'Valid Parentheses', difficulty:'Medium',
    description:'Given a string containing brackets, determine whether every opening bracket is correctly closed.',
    starter:'function isValid(s) {\n  // Write your solution here\n}',
    expected:'isValid', tests:[{input:'"()[]{}"',output:'true'},{input:'"(]"',output:'false'}]
  },
  {
    id:'code-05', title:'Longest Substring', difficulty:'Medium',
    description:'Return the length of the longest substring without repeating characters.',
    starter:'function lengthOfLongestSubstring(s) {\n  // Write your solution here\n}',
    expected:'lengthOfLongestSubstring', tests:[{input:'"abcabcbb"',output:'3'},{input:'"bbbbb"',output:'1'}]
  },
  {
    id:'code-06', title:'Merge Intervals', difficulty:'Medium',
    description:'Merge all overlapping intervals and return the resulting non-overlapping intervals.',
    starter:'function merge(intervals) {\n  // Write your solution here\n}',
    expected:'merge', tests:[{input:'[[1,3],[2,6],[8,10]]',output:'[[1,6],[8,10]]'},{input:'[[1,4],[4,5]]',output:'[[1,5]]'}]
  },
  {
    id:'code-07', title:'Binary Search', difficulty:'Medium',
    description:'Given a sorted array and a target, return the target index or -1 if it is absent.',
    starter:'function binarySearch(nums, target) {\n  // Write your solution here\n}',
    expected:'binarySearch', tests:[{input:'[1,3,5,7,9], 7',output:'3'},{input:'[2,4,6,8], 5',output:'-1'}]
  },
  {
    id:'code-08', title:'Product Except Self', difficulty:'Medium',
    description:'Return an array where each element is the product of all other elements without using division.',
    starter:'function productExceptSelf(nums) {\n  // Write your solution here\n}',
    expected:'productExceptSelf', tests:[{input:'[1,2,3,4]',output:'[24,12,8,6]'},{input:'[2,3,4]',output:'[12,8,6]'}]
  },
  {
    id:'code-09', title:'LRU Cache', difficulty:'Hard',
    description:'Design an LRU cache supporting get and put in O(1) average time.',
    starter:'class LRUCache {\n  constructor(capacity) {\n    // Write your solution here\n  }\n}',
    expected:'LRUCache', tests:[{input:'capacity=2; put(1,1); put(2,2); get(1)',output:'1'},{input:'capacity=2; put(1,1); put(2,2); put(3,3); get(2)',output:'-1'}]
  },
  {
    id:'code-10', title:'Word Ladder', difficulty:'Hard',
    description:'Find the shortest transformation sequence from beginWord to endWord using one-letter changes.',
    starter:'function ladderLength(beginWord, endWord, wordList) {\n  // Write your solution here\n}',
    expected:'ladderLength', tests:[{input:'"hit","cog",[... ]',output:'5'}]
  },
  {
    id:'code-11', title:'Course Schedule', difficulty:'Hard',
    description:'Given prerequisite pairs, determine whether all courses can be completed.',
    starter:'function canFinish(numCourses, prerequisites) {\n  // Write your solution here\n}',
    expected:'canFinish', tests:[{input:'2, [[1,0]]',output:'true'},{input:'2, [[1,0],[0,1]]',output:'false'}]
  },
  {
    id:'code-12', title:'Median of Two Sorted Arrays', difficulty:'Hard',
    description:'Find the median of two sorted arrays with logarithmic-time partitioning.',
    starter:'function findMedianSortedArrays(nums1, nums2) {\n  // Write your solution here\n}',
    expected:'findMedianSortedArrays', tests:[{input:'[1,3], [2]',output:'2'},{input:'[1,2], [3,4]',output:'2.5'}]
  },
  {
    id:'code-13', title:'Group Anagrams', difficulty:'Medium',
    description:'Group strings that are anagrams of each other.',
    starter:'function groupAnagrams(strs) {\n  // Write your solution here\n}',
    expected:'groupAnagrams', tests:[{input:'["eat","tea","tan","ate","nat","bat"]',output:'anagram groups'}]
  },
  {
    id:'code-14', title:'Maximum Subarray', difficulty:'Medium',
    description:'Find the contiguous subarray with the largest sum.',
    starter:'function maxSubArray(nums) {\n  // Write your solution here\n}',
    expected:'maxSubArray', tests:[{input:'[-2,1,-3,4,-1,2,1,-5,4]',output:'6'},{input:'[1]',output:'1'}]
  },
  {
    id:'code-15', title:'Climbing Stairs', difficulty:'Easy',
    description:'Count the distinct ways to climb n stairs when you can take one or two steps.',
    starter:'function climbStairs(n) {\n  // Write your solution here\n}',
    expected:'climbStairs', tests:[{input:'5',output:'8'},{input:'3',output:'3'}]
  },
];

const systemBank: Question[] = [
  { id:'sys-01', question:'Design a URL shortening service that can handle millions of requests. Explain APIs, storage, caching, IDs and scalability.' },
  { id:'sys-02', question:'Design a scalable notification service for email, SMS and push notifications. Explain queues, retries and rate limits.' },
  { id:'sys-03', question:'Design a food-delivery order tracking system. Explain real-time updates, storage and service boundaries.' },
  { id:'sys-04', question:'Design a file-upload service for large files. Explain object storage, resumable uploads and security.' },
  { id:'sys-05', question:'Design a chat application for millions of users. Explain message delivery, ordering, presence and storage.' },
  { id:'sys-06', question:'Design a ride-booking backend. Explain matching, location updates, consistency and failure handling.' },
  { id:'sys-07', question:'Design a video-streaming platform. Explain CDN usage, metadata storage, caching and scaling.' },
  { id:'sys-08', question:'Design an online code-judge service. Explain job queues, isolated execution and result storage.' },
  { id:'sys-09', question:'Design a search autocomplete service. Explain indexing, caching, latency and updates.' },
  { id:'sys-10', question:'Design an e-commerce cart service. Explain persistence, concurrency, checkout consistency and scaling.' },
];

const technicalBank: Question[] = [
  { id:'tech-01', question:'Explain the difference between an array and a linked list. When would you use each?' },
  { id:'tech-02', question:'What is normalization in DBMS and why is it useful?' },
  { id:'tech-03', question:'What is the difference between a process and a thread?' },
  { id:'tech-04', question:'Explain indexing in a relational database and its trade-offs.' },
  { id:'tech-05', question:'What is the difference between authentication and authorization?' },
  { id:'tech-06', question:'Explain time complexity and space complexity with a simple example.' },
  { id:'tech-07', question:'What happens when you type a URL into a browser and press Enter?' },
  { id:'tech-08', question:'Explain REST APIs and the purpose of common HTTP methods.' },
  { id:'tech-09', question:'What is object-oriented inheritance and when can composition be preferable?' },
  { id:'tech-10', question:'Explain SQL JOINs and give a practical example for an INNER JOIN.' },
  { id:'tech-11', question:'What is a deadlock in operating systems? How can it be prevented?' },
  { id:'tech-12', question:'What is caching and what problems can stale cache data create?' },
  { id:'tech-13', question:'Explain Git branching and a situation where you would create a feature branch.' },
  { id:'tech-14', question:'What is the difference between synchronous and asynchronous programming?' },
  { id:'tech-15', question:'Explain the difference between a primary key and a foreign key.' },
];

const behavioralBank: Question[] = [
  { id:'beh-01', question:'Tell me about yourself and one project you are proud of.' },
  { id:'beh-02', question:'Tell me about a time you had to learn something quickly.' },
  { id:'beh-03', question:'Tell me about a time you disagreed with a teammate. What did you do?' },
  { id:'beh-04', question:'Describe a difficult bug or failure and how you handled it.' },
  { id:'beh-05', question:'Tell me about a time you took ownership of a task.' },
  { id:'beh-06', question:'How do you prioritize when you have multiple deadlines?' },
  { id:'beh-07', question:'Describe a situation where you received critical feedback.' },
  { id:'beh-08', question:'Why do you want to work in software engineering?' },
  { id:'beh-09', question:'Tell me about a team project where your contribution mattered.' },
  { id:'beh-10', question:'How would you handle a requirement that is unclear?' },
  { id:'beh-11', question:'Tell me about a time you solved a problem without being told exactly what to do.' },
  { id:'beh-12', question:'What would you do if a teammate repeatedly missed their part of a deadline?' },
];

const communicationBank: Question[] = [
  { id:'com-01', question:'Explain a technical concept to a non-technical person in under one minute.' },
  { id:'com-02', question:'Give a concise introduction of yourself as if you were meeting an interviewer.' },
  { id:'com-03', question:'Explain one project you built using a clear beginning, middle and result.' },
  { id:'com-04', question:'Describe a technical problem and explain how you would communicate its impact to a manager.' },
  { id:'com-05', question:'Summarize your strongest technical skill and give one example.' },
];

/* ------------------------------------------------------------------ */
/* Persistent question allocator                                      */
/* ------------------------------------------------------------------ */

// Keep the legacy v2 history intact; v3 stores role-scoped question identifiers.
const USED_KEY = 'ai-placement-used-mock-question-ids-v3';

function getUsedIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(USED_KEY) || '[]');
    return Array.isArray(stored) ? stored.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function saveUsedIds(ids: string[]) {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(USED_KEY, JSON.stringify(ids));
    } catch (error) {
      console.error('Could not persist mock interview question history:', error);
    }
  }
}

function shuffled<T>(items: T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5);
}

function allocate<T extends { id: string }>(
  bank: T[],
  count: number,
  company: string,
  roleId: string,
  category: string
): T[] {
  const used = new Set(getUsedIds());
  const scopedId = (id: string) => `${company}::${roleId}::${category}::${id}`;
  let available = shuffled(bank).filter(item => !used.has(scopedId(item.id)));

  /* If this role's bank is exhausted, keep the current session usable. */
  if (available.length < count) {
    const fallback = shuffled(bank);
    available = [...available, ...fallback.filter(item => !available.some(x => x.id === item.id))];
  }

  const picked = available.slice(0, count);
  saveUsedIds([...new Set([...used, ...picked.map(x => scopedId(x.id))])]);
  return picked;
}

function allocateCodingSet(
  bank: CodingProblem[],
  company: string,
  roleId: string
): CodingProblem[] {
  const easy = bank.filter(x => x.difficulty === 'Easy');
  const medium = bank.filter(x => x.difficulty === 'Medium');
  const hard = bank.filter(x => x.difficulty === 'Hard');
  return [
    ...allocate(easy, 1, company, roleId, 'coding'),
    ...allocate(medium, 1, company, roleId, 'coding'),
    ...allocate(hard, 1, company, roleId, 'coding'),
  ];
}


const iconForRound = (type: RoundType) => {
  if (type === 'coding') return Code2;
  if (type === 'aptitude') return Brain;
  if (type === 'system') return LayoutDashboard;
  if (type === 'technical') return Briefcase;
  if (type === 'behavioral') return UserRound;
  return MessageCircle;
};

const roundColor = (type: RoundType) => {
  if (type === 'coding') return 'bg-blue-50 text-blue-600';
  if (type === 'aptitude') return 'bg-violet-50 text-violet-600';
  if (type === 'system') return 'bg-cyan-50 text-cyan-600';
  if (type === 'technical') return 'bg-emerald-50 text-emerald-600';
  if (type === 'behavioral') return 'bg-amber-50 text-amber-600';
  return 'bg-rose-50 text-rose-600';
};

/* ------------------------------------------------------------------ */
/* Browser voice helpers (no external TTS / avatar services)          */
/* ------------------------------------------------------------------ */

function pickEnglishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const lang = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-').toLowerCase();
  return (
    voices.find(v => lang(v) === 'en-in') ||
    voices.find(v => lang(v) === 'en-gb') ||
    voices.find(v => lang(v) === 'en-us') ||
    voices.find(v => lang(v).startsWith('en')) ||
    null
  );
}

function isNotReady(answer: string): boolean {
  const a = answer.toLowerCase();
  if (/\b(not ready|not yet|nope|wait|hold on|give me (a|some)|one (moment|minute|second))\b/.test(a)) return true;
  if (/^\s*no\b/.test(a) && !/\b(yes|yeah|yep|sure|okay|ok|go ahead)\b/.test(a)) return true;
  return false;
}

function buildSpokenFeedback(r: { correct: boolean; score: number; feedback: string }): string {
  const lead = r.score >= 80 ? 'Good answer.' : r.score >= 60 ? 'Decent answer.' : 'Thanks for answering.';
  let fb = (r.feedback || '').trim();
  const sentences = fb.match(/[^.!?]+[.!?]+/g);
  if (sentences) fb = sentences.slice(0, 2).join(' ').trim();
  if (fb.length > 220) {
    fb = fb.slice(0, 217);
    fb = fb.slice(0, Math.max(fb.lastIndexOf(' '), 100)).trimEnd() + '.';
  }
  if (!fb) {
    fb = r.correct
      ? 'You covered the main concept correctly.'
      : 'Your answer could be more complete and more specific.';
  }
  return `${lead} ${fb}`;
}

const difficultyPhrase = (d: 'Easy' | 'Medium' | 'Hard') =>
  `${d === 'Easy' ? 'an' : 'a'} ${d.toLowerCase()}`;

const statusLabel = (s: InterviewerStatus) =>
  s === 'speaking' ? 'AI is speaking...'
  : s === 'listening' ? 'Listening...'
  : s === 'evaluating' ? 'Evaluating...'
  : s === 'feedback' ? 'Feedback...'
  : 'AI Interviewer';

export default function MockInterviewsPage() {
  const [stage, setStage] = useState<Stage>('companies');
  const [selectedCompany, setSelectedCompany] = useState<CompanyConfig | null>(null);
  const [selectedRole, setSelectedRole] = useState<PracticeRole | null>(null);
  const [roleRounds, setRoleRounds] = useState<RoundConfig[]>([]);
  const [roleError, setRoleError] = useState('');
  const [roleMode, setRoleMode] = useState<'practice' | 'vacancies'>('practice');
  const [roleSearch, setRoleSearch] = useState('');
  const [roundIndex, setRoundIndex] = useState(0);
  const [roundQuestions, setRoundQuestions] = useState<Question[]>([]);
  const [codingSet, setCodingSet] = useState<CodingProblem[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [coding, setCoding] = useState('');
  const [codeMessage, setCodeMessage] = useState('');
  const [systemAnswer, setSystemAnswer] = useState('');
  const [voiceAnswer, setVoiceAnswer] = useState('');
  const [cameraOn, setCameraOn] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [streamError, setStreamError] = useState('');

  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);

  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [aiTranscript, setAiTranscript] = useState('');
  const [interviewerStatus, setInterviewerStatus] = useState<InterviewerStatus>('idle');
  const [completed, setCompleted] = useState(0);
  const [finalScore, setFinalScore] = useState(0);

  const [evaluation, setEvaluation] = useState<{ status: 'correct' | 'wrong' | 'checking' | 'error'; score?: number; feedback?: string }>({ status: 'checking' });
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState({ name: 'Student', initial: 'S', course: 'UG · CSE' });

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<any>(null);

  /* Voice engine refs */
  const flowRef = useRef(0);                       // invalidates stale conversation flows
  const speechIdRef = useRef(0);                   // invalidates stale utterance callbacks
  const revealTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const listenSessionRef = useRef(0);
  const listenActiveRef = useRef(false);
  const currentTextRef = useRef('');
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const answerHandlerRef = useRef<((text: string) => void) | null>(null);
  const restartCountRef = useRef(0);
  const startedRoundRef = useRef(false);
  const voiceScoreRef = useRef(0);
  const finishRoundRef = useRef<(roundScore: number) => void>(() => {});

  const currentRound = roleRounds[roundIndex];
  const selectedProfile = selectedRole ? roleInterviewProfiles[selectedRole.profile] : null;

  /* ---------------------------------------------------------------- */
  /* Low-level voice controls                                         */
  /* ---------------------------------------------------------------- */

  function clearReveal() {
    if (revealTimerRef.current) {
      clearInterval(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  }

  function stopSpeech() {
    speechIdRef.current += 1;
    clearReveal();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    utteranceRef.current = null;
    setIsAiSpeaking(false);
  }

  function stopRecognition() {
    listenActiveRef.current = false;
    listenSessionRef.current += 1;
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    const rec = recognitionRef.current;
    recognitionRef.current = null;
    if (rec) {
      rec.onstart = null;
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      try { rec.abort(); } catch {}
    }
    setIsListening(false);
  }

  function stopAllVoice() {
    stopRecognition();
    stopSpeech();
    answerHandlerRef.current = null;
  }

  /* ---------------------------------------------------------------- */
  /* AI speech with progressive word-by-word transcript               */
  /* ---------------------------------------------------------------- */

  function speakInterviewer(
    text: string,
    onFinished?: () => void,
    status: InterviewerStatus = 'speaking'
  ) {
    // Never let the microphone and the AI voice run together.
    stopRecognition();
    stopSpeech();

    const id = speechIdRef.current;
    const words = text.split(/\s+/).filter(Boolean);
    const synth =
      typeof window !== 'undefined' && 'speechSynthesis' in window
        ? window.speechSynthesis
        : null;

    const rate = 0.95;
    const msPerWord = 60000 / (150 * rate);
    const startedAt = Date.now();
    let shown = 0;
    let finished = false;
    let boundarySeen = false;

    setAiTranscript('');
    setIsAiSpeaking(true);
    setInterviewerStatus(status);

    const reveal = (count: number) => {
      const n = Math.min(words.length, Math.max(shown, count));
      if (n !== shown) {
        shown = n;
        setAiTranscript(words.slice(0, n).join(' '));
      }
    };

    const finish = () => {
      if (finished || speechIdRef.current !== id) return;
      finished = true;
      clearReveal();
      setAiTranscript(words.join(' '));
      setIsAiSpeaking(false);
      setInterviewerStatus('idle');
      onFinished?.();
    };

    // Timer fallback for progressive text + watchdog if the browser never fires onend.
    revealTimerRef.current = setInterval(() => {
      if (speechIdRef.current !== id) {
        clearReveal();
        return;
      }
      const elapsed = Date.now() - startedAt;
      if (!boundarySeen) reveal(Math.floor(elapsed / msPerWord));
      const limit = synth
        ? words.length * msPerWord * 2.5 + 5000
        : words.length * msPerWord + 300;
      if (elapsed > limit) {
        try { synth?.cancel(); } catch {}
        finish();
      }
    }, 100);

    if (!synth) return;

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = pickEnglishVoice();
    utterance.lang = 'en-IN';
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    }
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onboundary = (e: SpeechSynthesisEvent) => {
      if (speechIdRef.current !== id) return;
      if (e.name && e.name !== 'word') return;
      boundarySeen = true;
      const spokenBefore = text.slice(0, e.charIndex).split(/\s+/).filter(Boolean).length;
      reveal(spokenBefore + 1);
    };
    utterance.onend = () => finish();
    utterance.onerror = () => finish();

    utteranceRef.current = utterance;

    // Small delay after cancel() prevents Chrome from dropping the new utterance.
    setTimeout(() => {
      if (speechIdRef.current !== id || finished) return;
      synth.speak(utterance);
    }, 80);
  }

  /* ---------------------------------------------------------------- */
  /* Automatic microphone (Web Speech API)                            */
  /* ---------------------------------------------------------------- */

  function armSilenceTimer() {
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    silenceTimerRef.current = setTimeout(() => {
      submitSpokenAnswer();
    }, 3000);
  }

  function beginRecognition() {
    const Ctor =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!Ctor) {
      setSpeechSupported(false);
      setSpeechError(
        'Speech recognition is not supported in this browser. Use Chrome or Edge, or type your answer below and press Submit Answer.'
      );
      return;
    }

    if (!micOn) {
      setSpeechError('Your microphone is turned off. Turn it on, or type your answer below and press Submit Answer.');
      return;
    }

    // Prevent duplicate recognition sessions.
    stopRecognition();

    const session = listenSessionRef.current;
    const baseText = currentTextRef.current ? `${currentTextRef.current.trim()} ` : '';
    const rec = new Ctor();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-IN';

    listenActiveRef.current = true;

    rec.onstart = () => {
      if (listenSessionRef.current !== session) return;
      setIsListening(true);
      setInterviewerStatus('listening');
    };

    rec.onresult = (event: any) => {
      if (listenSessionRef.current !== session) return;
      let finalText = '';
      let interim = '';
      for (let i = 0; i < event.results.length; i++) {
        const r = event.results[i];
        if (r.isFinal) finalText += `${r[0].transcript} `;
        else interim += r[0].transcript;
      }
      const text = `${baseText}${finalText}${interim}`.replace(/\s+/g, ' ').trim();
      currentTextRef.current = text;
      setVoiceAnswer(text);
      if (text) {
        restartCountRef.current = 0;
        armSilenceTimer();
      }
    };

    rec.onerror = (event: any) => {
      if (listenSessionRef.current !== session) return;
      const err = event?.error;
      if (err === 'not-allowed' || err === 'service-not-allowed') {
        listenActiveRef.current = false;
        setIsListening(false);
        setSpeechError('Microphone permission was denied. Allow access in the browser, or type your answer and press Submit Answer.');
      } else if (err === 'network') {
        listenActiveRef.current = false;
        setIsListening(false);
        setSpeechError('Speech recognition lost its network connection. Press Retry Microphone, or type your answer.');
      } else if (err === 'no-speech' || err === 'aborted') {
        // handled in onend
      } else {
        setSpeechError(`Speech recognition error: ${err}`);
      }
    };

    rec.onend = () => {
      if (listenSessionRef.current !== session) return;
      setIsListening(false);
      if (!listenActiveRef.current) return;

      if (currentTextRef.current.trim()) {
        submitSpokenAnswer();
        return;
      }

      if (restartCountRef.current < 4) {
        restartCountRef.current += 1;
        setTimeout(() => {
          if (listenActiveRef.current && listenSessionRef.current === session) beginRecognition();
        }, 250);
      } else {
        listenActiveRef.current = false;
        setSpeechError("I couldn't hear you. Press Retry Microphone, or type your answer and press Submit Answer.");
      }
    };

    recognitionRef.current = rec;
    try {
      rec.start();
    } catch {
      setSpeechError('Could not start the microphone. Press Retry Microphone.');
    }
  }

  function listenForAnswer(onAnswer: (text: string) => void) {
    // Always stop the AI voice before the microphone starts.
    stopSpeech();
    stopRecognition();
    answerHandlerRef.current = onAnswer;
    currentTextRef.current = '';
    restartCountRef.current = 0;
    setVoiceAnswer('');
    setSpeechError('');
    setInterviewerStatus('listening');
    beginRecognition();
  }

  function submitSpokenAnswer() {
    const handler = answerHandlerRef.current;
    if (!handler) return;
    const text = currentTextRef.current.trim();
    if (!text) {
      setSpeechError('Please say or type your answer first.');
      return;
    }
    answerHandlerRef.current = null;
    stopRecognition();
    setVoiceAnswer(text);
    handler(text);
  }

  function retryMicrophone() {
    if (!answerHandlerRef.current) return;
    restartCountRef.current = 0;
    setSpeechError('');
    beginRecognition();
  }

  function onTypedAnswer(value: string) {
    setVoiceAnswer(value);
    currentTextRef.current = value;
  }

  /* ---------------------------------------------------------------- */
  /* Round conversation engine                                        */
  /* ---------------------------------------------------------------- */

  function runVoiceRound(
    round: RoundConfig,
    rIdx: number,
    questions: Question[],
    flow: number,
    welcome: string
  ) {
    const total = questions.length;
    const alive = () => flowRef.current === flow;

    const finishVoiceRound = () => {
      const finalVoiceScore = Math.round(Math.min(100, voiceScoreRef.current));
      speakInterviewer('Thank you. That completes this interview round.', () => {
        if (!alive()) return;
        finishRoundRef.current(finalVoiceScore);
      });
    };

    const handleAnswer = async (i: number, answer: string) => {
      if (!alive()) return;
      setInterviewerStatus('evaluating');
      setAiTranscript('Evaluating your answer...');

      const result = await evaluateOpenAnswer(questions[i].question, answer, round.type);
      if (!alive()) return;

      let spoken: string;
      if (!result) {
        spoken = "I wasn't able to verify that answer, so let's move on.";
      } else {
        if (result.correct) voiceScoreRef.current += result.score / total;
        spoken = buildSpokenFeedback(result);
      }

      const isLast = i >= total - 1;
      speakInterviewer(
        spoken,
        () => {
          if (!alive()) return;
          if (isLast) finishVoiceRound();
          else askQuestion(i + 1, 'Next question. ');
        },
        'feedback'
      );
    };

    const askQuestion = (i: number, lead: string) => {
      if (!alive()) return;
      setQuestionIndex(i);
      setVoiceAnswer('');
      currentTextRef.current = '';
      setSpeechError('');
      setEvaluation({ status: 'checking' });
      speakInterviewer(`${lead}${questions[i].question}`, () => {
        if (!alive()) return;
        listenForAnswer(answer => handleAnswer(i, answer));
      });
    };

    const askReady = (text: string) => {
      speakInterviewer(text, () => {
        if (!alive()) return;
        listenForAnswer(answer => {
          if (!alive()) return;
          if (isNotReady(answer)) {
            askReady('No problem. Take your time, and tell me when you are ready.');
          } else {
            speakInterviewer("Great. Let's start the interview.", () => askQuestion(0, ''));
          }
        });
      });
    };

    if (rIdx === 3) {
      // Round 4: greeting + ready check, then the questions.
      askReady(`Hello, I'm your AI mock interviewer. ${welcome} Are you ready?`);
    } else {
      askQuestion(0, `${welcome} `);
    }
  }

  function beginRound(
    round: RoundConfig,
    rIdx: number,
    questions: Question[],
    problems: CodingProblem[],
    flow: number
  ) {
    const welcome = `Welcome to Round ${rIdx + 1}. This is your ${round.title}.`;
    voiceScoreRef.current = 0;

    if (round.type === 'aptitude') {
      speakInterviewer(`${welcome} Question 1. ${questions[0]?.question ?? ''}`);
    } else if (round.type === 'coding') {
      const p = problems[0];
      speakInterviewer(
        `${welcome} You have three coding problems. Problem 1 is ${p?.title ?? 'the first problem'}, ${p ? difficultyPhrase(p.difficulty) : 'an easy'} problem.`
      );
    } else if (round.type === 'system') {
      speakInterviewer(`${welcome} ${questions[0]?.question ?? ''}`);
    } else {
      runVoiceRound(round, rIdx, questions, flow, welcome);
    }
  }

  /* Start each round's interviewer exactly once, after its questions exist. */
  useEffect(() => {
    if (stage !== 'interview' || !selectedCompany || !currentRound) return;
    if (startedRoundRef.current) return;

    const ready = currentRound.type === 'coding' ? codingSet.length > 0 : roundQuestions.length > 0;
    if (!ready) return;

    startedRoundRef.current = true;
    flowRef.current += 1;
    beginRound(currentRound, roundIndex, roundQuestions, codingSet, flowRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, selectedCompany, currentRound, roundIndex, roundQuestions, codingSet]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const u = JSON.parse(raw);
        const full = `${u.first_name || ''} ${u.last_name || ''}`.trim() || 'Student';
        setCurrentUser({
          name: full,
          initial: full.charAt(0).toUpperCase(),
          course: u.course || 'UG · CSE',
        });
      }
    } catch {}
  }, []);

  useEffect(() => {
    // Prime the browser voice list so an English voice is available on first speech.
    try { window.speechSynthesis?.getVoices(); } catch {}
    return () => {
      streamRef.current?.getTracks().forEach(t => t.stop());
      stopAllVoice();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [stage, cameraOn, roundIndex]);

  const totalMinutes = useMemo(
    () => roleRounds.reduce((a, r) => a + r.duration, 0),
    [roleRounds]
  );


  async function enableCamera() {
    setStreamError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current?.getTracks().forEach(t => t.stop());
      streamRef.current = stream;
      setCameraOn(true);
      setMicOn(true);
      setTimeout(() => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      }, 50);
    } catch {
      setStreamError('Camera/microphone permission was not granted. Allow access in the browser and try again.');
      setCameraOn(false);
    }
  }

  function toggleMic() {
    const track = streamRef.current?.getAudioTracks()[0];
    if (!track) return;
    track.enabled = !track.enabled;
    setMicOn(track.enabled);
  }

  function toggleCamera() {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track) return;
    track.enabled = !track.enabled;
    setCameraOn(track.enabled);
  }

  function selectCompany(company: CompanyConfig) {
    setSelectedCompany(company);
    setSelectedRole(null);
    setRoleRounds([]);
    setRoleError('');
    setRoleSearch('');
    setRoleMode('practice');
    setStage('roles');
  }

  function chooseRole(role: PracticeRole) {
    setSelectedRole(role);
    setRoleError('');
  }

  function continueWithRole() {
    if (!selectedCompany) {
      setRoleError('Choose a company before selecting a role.');
      return;
    }

    const availableRoles = practiceRolesByCompany[selectedCompany.name] ?? [];
    if (!selectedRole || selectedRole.company !== selectedCompany.name || !availableRoles.some(role => role.id === selectedRole.id)) {
      setRoleError('Select a practice role belonging to the selected company.');
      return;
    }

    const profile = roleInterviewProfiles[selectedRole.profile];
    if (!profile) {
      setRoleError('Interview configuration is unavailable for this role. Choose another role.');
      return;
    }

    const rounds = selectedCompany.rounds.filter(round => profile.rounds.includes(round.type));
    const hasQuestions = rounds.some(round => {
      if (round.type === 'coding') return (profile.codingProblems ?? codingBank).length >= 3;
      if (round.type === 'technical') return profile.technicalQuestions.length > 0 || technicalBank.length > 0;
      if (round.type === 'system') return profile.systemQuestions.length > 0 || systemBank.length > 0;
      if (round.type === 'aptitude') return aptitudeBank.length > 0;
      if (round.type === 'behavioral') return behavioralBank.length > 0;
      return communicationBank.length > 0;
    });

    if (rounds.length === 0 || !hasQuestions) {
      setRoleError('This role does not currently have a valid interview round and question set. Please choose another role.');
      return;
    }

    setRoleRounds(rounds);
    setRoundIndex(0);
    setCompleted(0);
    setFinalScore(0);
    setEvaluation({ status: 'checking' });
    setIsEvaluating(false);
    prepareRound(selectedCompany, 0, rounds);
    setStage('rounds');
  }

  function prepareRound(company: CompanyConfig, index: number, rounds = roleRounds) {
    const round = rounds[index];
    const role = selectedRole;
    const profile = role ? roleInterviewProfiles[role.profile] : null;
    if (!round || !role || !profile || role.company !== company.name) {
      setRoleError('The selected company and role are no longer available. Choose them again to continue.');
      setStage('roles');
      return;
    }

    // Cancel any running conversation / voice from the previous round.
    flowRef.current += 1;
    startedRoundRef.current = false;
    stopAllVoice();

    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setCodeMessage('');
    setSystemAnswer('');
    setVoiceAnswer('');
    currentTextRef.current = '';
    setSpeechError('');
    setInterviewerStatus('idle');
    setAiTranscript('');
    setEvaluation({ status: 'checking' });
    setIsEvaluating(false);

    if (round.type === 'aptitude') {
      setRoundQuestions(allocate(aptitudeBank, 10, company.name, role.id, 'aptitude'));
    } else if (round.type === 'system') {
      setRoundQuestions(allocate(profile.systemQuestions.length ? profile.systemQuestions : systemBank, 1, company.name, role.id, 'system'));
    } else if (round.type === 'technical') {
      setRoundQuestions(allocate(profile.technicalQuestions.length ? profile.technicalQuestions : technicalBank, 3, company.name, role.id, 'technical'));
    } else if (round.type === 'behavioral') {
      setRoundQuestions(allocate(behavioralBank, 3, company.name, role.id, 'behavioral'));
    } else if (round.type === 'communication') {
      setRoundQuestions(allocate(communicationBank, 2, company.name, role.id, 'communication'));
    } else {
      setRoundQuestions([]);
    }

    if (round.type === 'coding') {
      const set = allocateCodingSet(profile.codingProblems ?? codingBank, company.name, role.id);
      setCodingSet(set);
      setCoding(set[0]?.starter || '');
    } else {
      setCodingSet([]);
      setCoding('');
    }
  }

  async function startRound() {
    if (!selectedCompany || !selectedRole || !currentRound || selectedRole.company !== selectedCompany.name || roleRounds.length === 0) {
      setRoleError('Select a company and role with available interview rounds before starting.');
      return;
    }

    if (!cameraOn) {
      try {
        await enableCamera();
      } catch {
        // enableCamera already displays the permission error.
      }
    }

    // The interviewer for this round starts from the effect once the stage is 'interview'.
    setStage('interview');
  }

  function finishCurrentRound(roundScore: number) {
    if (!selectedCompany || !selectedRole) return;
    const nextCompleted = completed + 1;
    const calculatedFinal = Math.round(((finalScore * completed) + roundScore) / nextCompleted);
    setCompleted(nextCompleted);
    setFinalScore(calculatedFinal);

    if (roundIndex < roleRounds.length - 1) {
      const next = roundIndex + 1;
      setRoundIndex(next);
      // IMPORTANT: stay inside the interview. The next round's interviewer starts from the effect.
      prepareRound(selectedCompany, next);
    } else {
      stopAllVoice();
      setFinalScore(calculatedFinal);
      setStage('result');
    }
  }

  // Always points to the latest version so async conversation flows never use stale scores/rounds.
  finishRoundRef.current = finishCurrentRound;

  async function evaluateOpenAnswer(
    question: string,
    answer: string,
    roundType: RoundType
  ) {
    setIsEvaluating(true);
    setEvaluation({ status: 'checking' });

    try {
      const response = await fetch(
`${process.env.NEXT_PUBLIC_API_URL}/api/mock-interview/evaluate`   ,     {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            question,
            answer,
            round_type: roundType,
          }),
        }
      );

      const responseText = await response.text();

      console.log('Evaluator HTTP status:', response.status);
      console.log('Evaluator response:', responseText);

      if (!response.ok) {
        throw new Error(
          `Backend returned ${response.status}: ${responseText}`
        );
      }

      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error(
          `Backend returned invalid JSON: ${responseText}`
        );
      }

      console.log('Evaluator result:', result);

      const score = Math.max(
        0,
        Math.min(100, Number(result.score) || 0)
      );

      const correct =
        Boolean(result.correct) && score >= 70;

      setEvaluation({
        status: correct ? 'correct' : 'wrong',
        score,
        feedback:
          result.feedback ||
          (
            correct
              ? 'Your answer is relevant and sufficiently correct.'
              : 'Your answer does not correctly address the question.'
          ),
      });

      return {
        correct,
        score,
        feedback: result.feedback || '',
      };

    } catch (error) {

      console.error('OPEN ANSWER EVALUATION ERROR:', error);

      setEvaluation({
        status: 'error',
        feedback:
          error instanceof Error
            ? error.message
            : 'AI verification failed.',
      });

      return null;

    } finally {
      setIsEvaluating(false);
    }
  }

  async function submitAptitude() {
    const q = roundQuestions[questionIndex];
    if (!q || selectedAnswer === null || isEvaluating) return;

    // MCQ answers are deterministic: never let an AI/word-count heuristic override the answer key.
    const correct = selectedAnswer === q.answer;
    const nextScore = score + (correct ? 10 : 0);
    setScore(nextScore);
    setEvaluation({
      status: correct ? 'correct' : 'wrong',
      score: correct ? 100 : 0,
      feedback: correct ? 'Correct answer.' : `Wrong answer. Correct answer: ${q.options?.[q.answer ?? -1] ?? 'Not available'}`,
    });
    setSelectedAnswer(null);

    setTimeout(() => {
      if (questionIndex < roundQuestions.length - 1) {
        const next = questionIndex + 1;
        setQuestionIndex(next);
        setEvaluation({ status: 'checking' });
        speakInterviewer(`Question ${next + 1}. ${roundQuestions[next].question}`);
      } else {
        // 10 questions x 10 points = 100, so the round score is already a percentage.
        finishCurrentRound(Math.min(100, nextScore));
      }
    }, 900);
  }

  async function submitCoding() {
    const p = codingSet[questionIndex];
    if (!p || isEvaluating) return;

    if (!coding.trim() || coding.trim() === p.starter.trim()) {
      setCodeMessage('Wrong: you have not submitted an implemented solution.');
      setEvaluation({ status: 'wrong', score: 0, feedback: 'The starter code was submitted without a solution.' });
      speakInterviewer('Please implement a solution before submitting.');
      return;
    }

    setIsEvaluating(true);
    setEvaluation({ status: 'checking' });
    setCodeMessage('AI is checking the solution against the problem and sample cases...');

    try {
      const response = await fetch('http://127.0.0.1:8000/api/mock-interview/evaluate-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problem: `${selectedProfile?.codingLanguage ?? 'JavaScript'} coding task focused on ${selectedProfile?.codingFocus ?? 'problem solving'}: ${p.description}`,
          title: p.title,
          difficulty: p.difficulty,
          starter: p.starter,
          code: coding,
          tests: p.tests,
        }),
      });
      if (!response.ok) throw new Error('AI code evaluator request failed');
      const result = await response.json();
      const correct = Boolean(result.correct) && Number(result.score) >= 70;
      const resultScore = Math.max(0, Math.min(100, Number(result.score) || 0));
      setEvaluation({ status: correct ? 'correct' : 'wrong', score: resultScore, feedback: result.feedback || '' });
      setCodeMessage(correct ? 'Correct — AI evaluation passed the submitted solution.' : 'Wrong — AI found that the submitted solution does not correctly solve the problem.');

      if (correct) {
        const nextScore = score + (p.difficulty === 'Easy' ? 20 : p.difficulty === 'Medium' ? 30 : 50);
        setScore(nextScore);
        setTimeout(() => {
          if (questionIndex < codingSet.length - 1) {
            const next = questionIndex + 1;
            setQuestionIndex(next);
            setCoding(codingSet[next].starter);
            setCodeMessage('');
            setEvaluation({ status: 'checking' });
            speakInterviewer(
              `Well done. Next is problem ${next + 1}: ${codingSet[next].title}, ${difficultyPhrase(codingSet[next].difficulty)} problem.`
            );
          } else {
            finishCurrentRound(Math.min(100, nextScore));
          }
        }, 1000);
      } else {
        speakInterviewer('That solution is not correct yet. Review the feedback and try again.');
      }
    } catch {
      setEvaluation({ status: 'error', score: 0, feedback: 'AI code verification is unavailable. The submission was not marked correct.' });
      setCodeMessage('Could not verify with AI. Nothing is marked correct until verification succeeds.');
    } finally {
      setIsEvaluating(false);
    }
  }

  async function submitSystem() {
    const answer = systemAnswer.trim();
    if (answer.split(/\s+/).filter(Boolean).length < 30 || isEvaluating) return;
    const flow = flowRef.current;
    setInterviewerStatus('evaluating');
    setAiTranscript('Evaluating your design...');
    const result = await evaluateOpenAnswer(roundQuestions[0]?.question || '', answer, 'system');
    if (flowRef.current !== flow) return;
    if (!result) {
      speakInterviewer('I could not verify that answer. Please try submitting again.');
      return;
    }
    speakInterviewer(
      buildSpokenFeedback(result),
      () => {
        if (flowRef.current !== flow) return;
        finishRoundRef.current(result.score);
      },
      'feedback'
    );
  }

  function renderInterviewerStrip() {
    return (
      <div className="mb-5 flex items-center gap-4 overflow-hidden rounded-2xl border border-violet-100 bg-gradient-to-r from-[#F8F5FF] to-[#EEF3FF] p-3 pr-5 shadow-sm">
        <AIBot status={interviewerStatus} size={84} />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-[11px] font-semibold text-violet-600">
            {interviewerStatus === 'listening' ? <Mic className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            {statusLabel(interviewerStatus)}
          </p>
          <p className="mt-1 min-h-[1.5rem] text-sm leading-6 text-slate-700">{aiTranscript}</p>
        </div>
      </div>
    );
  }

  function renderAptitude() {
    const q = roundQuestions[questionIndex];
    if (!q) return null;

    return (
      <div className="grid gap-5 lg:grid-cols-[1fr_330px]">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-violet-600">Question {questionIndex + 1} of {roundQuestions.length}</p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900">{q.question}</h2>
            </div>
            <span className="flex items-center gap-1 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500"><Clock3 className="h-4 w-4" /> Timed</span>
          </div>
          <div className="mt-7 space-y-3">
            {q.options?.map((option, i) => (
              <button key={option} onClick={() => setSelectedAnswer(i)}
                className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition ${selectedAnswer === i ? 'border-violet-500 bg-violet-50 text-violet-800' : 'border-slate-200 hover:border-violet-200 hover:bg-slate-50'}`}>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold">{String.fromCharCode(65 + i)}</span>
                {option}
              </button>
            ))}
          </div>
          <button onClick={submitAptitude} disabled={selectedAnswer === null}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-40">
            Submit & Continue <ArrowRight className="h-4 w-4" />
          </button>
        </section>
        <ProgressCard title="Aptitude Progress" current={questionIndex + 1} total={roundQuestions.length} />
      </div>
    );
  }

  function renderCoding() {
    const p = codingSet[questionIndex];
    if (!p) return null;

    return (
      <div className="space-y-5">
        <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">Problem {questionIndex + 1} of {codingSet.length}</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900">{p.title}</h2>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${p.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700' : p.difficulty === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>{p.difficulty}</span>
            </div>
            <p className="mt-5 text-sm leading-7 text-slate-600">{p.description}</p>
            <div className="mt-5 rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-500">Sample test cases</p>
              {p.tests.map((t, i) => (
                <div key={i} className="mt-3 rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs">
                  <div><span className="text-slate-400">Input:</span> {t.input}</div>
                  <div className="mt-1"><span className="text-slate-400">Expected:</span> {t.output}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1020] shadow-sm">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-white"><Code2 className="h-4 w-4" /> Code Editor</div>
              <span className="text-[11px] text-slate-400">{selectedProfile?.codingLanguage ?? 'JavaScript'}</span>
            </div>
            <textarea value={coding} onChange={e => setCoding(e.target.value)} spellCheck={false}
              className="min-h-[390px] w-full resize-y bg-[#0B1020] p-5 font-mono text-sm leading-7 text-slate-100 outline-none" />
            <div className="flex items-center gap-3 border-t border-white/10 p-3">
              <button onClick={() => { setCoding(p.starter); setCodeMessage(''); }} className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"><RotateCcw className="h-3.5 w-3.5" /> Reset</button>
              <button onClick={submitCoding} className="ml-auto flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-600"><Play className="h-3.5 w-3.5 fill-current" /> Run Tests</button>
            </div>
          </section>
        </div>
        {codeMessage && (
          <div className={`rounded-xl border p-4 text-sm ${codeMessage.includes('passed') ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-amber-200 bg-amber-50 text-amber-700'}`}>
            {codeMessage}
          </div>
        )}
        <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs text-blue-700">
        Your solution is sent to the configured evaluator with the role-specific language and sample cases. Code is not executed in the browser.
        </div>
      </div>
    );
  }

  function renderSystem() {
    const q = roundQuestions[0];
    return (
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-cyan-600">System Design Challenge</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Design & Explain</h2>
            </div>
            <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">Open-ended</span>
          </div>
          <div className="mt-5 rounded-xl bg-slate-50 p-5">
            <p className="text-sm leading-7 text-slate-700">{q?.question}</p>
          </div>
          <textarea value={systemAnswer} onChange={e => setSystemAnswer(e.target.value)}
            placeholder="Write your requirements, components, APIs, database choice, scaling, caching and reliability approach..."
            className="mt-5 min-h-[330px] w-full rounded-xl border border-slate-200 p-5 text-sm leading-7 outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-50" />
          <button onClick={submitSystem} disabled={systemAnswer.trim().split(/\s+/).filter(Boolean).length < 30}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-40">
            Submit Design <Send className="h-4 w-4" />
          </button>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-900">What to cover</p>
          <div className="mt-4 space-y-2">
            {['Requirements', 'High-level architecture', 'API design', 'Database choice', 'Caching & scalability', 'Reliability & failure handling'].map(x => (
              <div key={x} className="flex items-center gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-600"><Check className="h-4 w-4 text-emerald-500" /> {x}</div>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-indigo-50 p-4 text-xs leading-6 text-indigo-700">
            Tip: Start with requirements, then draw the major services/data flow mentally before discussing implementation details.
          </div>
        </section>
      </div>
    );
  }

  function renderVoiceRound() {
    const q = roundQuestions[questionIndex];
    if (!q) return null;

    const canSubmit = voiceAnswer.trim().length > 0 && !!answerHandlerRef.current;
    const showRetryMic =
      interviewerStatus === 'listening' && !isListening && speechSupported && !!answerHandlerRef.current;

    return (
      <div className="space-y-5">

        {/* AI INTERVIEWER BOT */}
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
          <div className="relative min-h-[640px] overflow-hidden bg-gradient-to-br from-[#F8F5FF] via-[#F3EEFF] to-[#EAF1FF]">

            {/* Top bar */}
            <div className="absolute left-6 right-6 top-6 z-20 flex items-center justify-between">
              <div className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-white shadow-lg">
                AI Interviewer Connected
              </div>
              <div className="rounded-full bg-white/80 px-4 py-2 text-xs font-medium text-slate-600 shadow-sm backdrop-blur">
                Question {questionIndex + 1} of {roundQuestions.length}
              </div>
            </div>

            <div className="flex min-h-[640px] flex-col items-center justify-center px-6 pb-8 pt-20">

              <AIBot status={interviewerStatus} size={300} />

              {/* Status pill */}
              <div className="mt-2 flex items-center gap-2 rounded-full bg-white/90 px-5 py-2.5 text-xs font-semibold text-violet-700 shadow-sm">
                {interviewerStatus === 'listening' ? (
                  <MicBars />
                ) : interviewerStatus === 'speaking' || interviewerStatus === 'feedback' ? (
                  <Volume2 className="h-4 w-4" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                {statusLabel(interviewerStatus)}
              </div>

              {/* AI transcript */}
              <div className="mt-5 w-full max-w-3xl rounded-2xl border border-violet-100 bg-white/80 p-5 shadow-sm backdrop-blur">
                <div className="flex items-center gap-2 text-xs font-semibold text-violet-600">
                  <Volume2 className="h-4 w-4" />
                  AI Interviewer
                </div>
                <p className="mt-3 min-h-[3.5rem] text-base leading-7 text-slate-800">
                  {aiTranscript}
                  {isAiSpeaking && <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-violet-500" />}
                </p>
              </div>

              {/* Candidate live transcript */}
              <div className="mt-3 w-full max-w-3xl rounded-2xl border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                    <UserRound className="h-4 w-4" />
                    You
                  </div>
                  {isListening && (
                    <div className="flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-[11px] font-semibold text-rose-600">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" />
                      Listening
                    </div>
                  )}
                </div>
                <p className={`mt-3 min-h-[2.5rem] text-sm leading-7 ${voiceAnswer ? 'text-slate-800' : 'text-slate-400'}`}>
                  {voiceAnswer ||
                    (interviewerStatus === 'listening'
                      ? 'Listening... start speaking.'
                      : 'Your answer will appear here as you speak.')}
                </p>
              </div>
            </div>

            {/* Your camera */}
            {cameraOn && (
              <div className="absolute bottom-5 right-5 z-20 h-28 w-40 overflow-hidden rounded-xl border-2 border-white bg-slate-900 shadow-lg">
                <video ref={videoRef} autoPlay muted playsInline className="h-full w-full object-cover" />
                <span className="absolute bottom-1 left-1 rounded bg-black/50 px-1.5 py-0.5 text-[9px] font-semibold text-white">YOU</span>
              </div>
            )}
          </div>
        </section>

        {/* ANSWER AREA (automatic; manual fallback) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">Your Answer</p>
              <p className="mt-1 text-xs text-slate-400">
                The microphone starts automatically after the AI finishes speaking. Your answer is submitted when you stop talking.
              </p>
            </div>
          </div>

          <textarea
            value={voiceAnswer}
            onChange={e => onTypedAnswer(e.target.value)}
            placeholder={
              isListening
                ? 'Speak your answer or type it here if the microphone is not working...'
                : interviewerStatus === 'listening'
                ? 'Type your answer here if the microphone is unavailable or not hearing you...'
                : 'Your spoken answer will appear here, and you can also type here if needed.'
            }
            className="mt-4 min-h-[140px] w-full rounded-xl border border-slate-200 p-4 text-sm leading-7 outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-50"
          />

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={submitSpokenAnswer}
              disabled={!canSubmit}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
              Submit Answer
            </button>

            {showRetryMic && (
              <button
                onClick={retryMicrophone}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Mic className="h-4 w-4" />
                Retry Microphone
              </button>
            )}
          </div>

          {speechError && (
            <p className="mt-3 text-xs font-medium text-rose-600">{speechError}</p>
          )}
        </section>

      </div>
    );
  }

  function renderInterview() {
    if (!currentRound) return null;
    if (currentRound.type === 'aptitude') return <>{renderInterviewerStrip()}{renderAptitude()}</>;
    if (currentRound.type === 'coding') return <>{renderInterviewerStrip()}{renderCoding()}</>;
    if (currentRound.type === 'system') return <>{renderInterviewerStrip()}{renderSystem()}</>;
    return renderVoiceRound();
  }

  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur-md">
        <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
          <button onClick={() => setSidebarOpen(true)} className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-50 lg:hidden"><Menu className="h-5 w-5" /></button>
          <button type="button" onClick={() => router.push('/dashboard')} className="flex shrink-0 items-center gap-2.5 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 text-sm font-bold text-white shadow-md shadow-violet-200">AP</div>
            <div className="hidden leading-tight sm:block"><p className="text-sm font-semibold text-slate-800">AI Placement</p><p className="text-[11px] text-slate-400">AI Career &amp; Placement Mentor</p></div>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button className="hidden h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-50 sm:flex"><Bell className="h-4 w-4" /></button>
            <div className="flex items-center gap-2 rounded-xl px-2 py-1.5"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-blue-500 text-xs font-bold text-white">{currentUser.initial}</div><div className="hidden text-left sm:block"><p className="text-xs font-semibold text-slate-700">{currentUser.name}</p><p className="text-[10px] text-slate-400">{currentUser.course}</p></div></div>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="hidden min-h-[calc(100vh-64px)] w-[245px] shrink-0 flex-col border-r border-slate-100 bg-white lg:flex">
          <Sidebar active="Mock Interview" onNavigate={(href) => router.push(href)} />
        </aside>

        <AnimatePresence>
          {sidebarOpen && (
            <><motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-40 bg-slate-900/20 lg:hidden" />
            <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} className="fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-white p-5 shadow-2xl lg:hidden"><div className="flex items-center justify-between"><div className="flex items-center gap-2"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 text-xs font-bold text-white">AP</div><span className="text-sm font-semibold">AI Placement</span></div><button onClick={() => setSidebarOpen(false)}><X className="h-5 w-5 text-slate-500" /></button></div><div className="mt-7 flex min-h-0 flex-1 flex-col"><Sidebar active="Mock Interview" onNavigate={(href) => { setSidebarOpen(false); router.push(href); }} /></div></motion.aside></>
          )}
        </AnimatePresence>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {stage === 'companies' && (
              <motion.div key="companies" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                  <div><p className="text-xs font-semibold uppercase tracking-wider text-violet-600">Interview Center</p><h1 className="mt-1 text-2xl font-semibold text-slate-900 sm:text-3xl">Mock Interviews</h1><p className="mt-2 text-sm text-slate-500">Practice company-specific rounds with coding, aptitude, system design and AI-led interviews.</p></div>
                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500"><ShieldCheck className="h-4 w-4 text-emerald-500" /> Practice Mode</div>
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-[#24164F] via-[#382879] to-[#2A4C91] p-6 shadow-sm sm:p-8">
                  <div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-wider text-violet-200">AI Mock Interview Studio</p><h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Prepare like you are entering the real interview.</h2><p className="mt-3 text-sm leading-6 text-violet-100">Choose a company. You will see every round first, then complete each round one by one. Question sets are rotated so the same user does not keep seeing the same questions.</p></div>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3"><Stat label="Companies" value="10" /><Stat label="Aptitude" value="10+ Q / round" /><Stat label="Coding" value="Easy · Medium · Hard" /></div>
                </div>

                <div className="mt-7 flex items-center justify-between"><div><h2 className="text-lg font-semibold">Top 10 Companies</h2><p className="mt-1 text-xs text-slate-400">Select a company to view its complete practice flow.</p></div></div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                  {companies.map(company => (
                    <motion.button key={company.name} whileHover={{ y: -3 }} onClick={() => selectCompany(company)} className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100">
                      <div className="flex items-start justify-between"><div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${company.logoClass} text-lg font-bold text-white shadow-sm`}>{company.short}</div><span className="flex items-center gap-1 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[10px] font-semibold text-slate-500">{company.rounds.length} rounds <ChevronRight className="h-3 w-3" /></span></div>
                      <h3 className="mt-5 text-base font-semibold">{company.name}</h3>
                      <p className="mt-1 text-xs text-slate-400">Personalized practice interview</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">{company.rounds.slice(0, 3).map((r, i) => <span key={i} className="rounded-md bg-slate-50 px-2 py-1 text-[10px] text-slate-500">{r.title}</span>)}</div>
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-xs font-semibold text-violet-600">Start Mock Interview</span><ArrowRight className="h-4 w-4 text-violet-500 transition group-hover:translate-x-1" /></div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {stage === 'roles' && selectedCompany && (
              <motion.div key="roles" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-5xl">
                <button type="button" onClick={() => { setSelectedCompany(null); setSelectedRole(null); setRoleRounds([]); setRoleError(''); setStage('companies'); }} className="mb-4 flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-violet-600">
                  <ArrowLeft className="h-4 w-4" /> Back to companies
                </button>
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedCompany.logoClass} text-xl font-bold text-white`}>{selectedCompany.short}</div>
                    <div><p className="text-xs font-semibold uppercase tracking-wider text-violet-600">{selectedCompany.name} · Interview setup</p><h1 className="mt-1 text-2xl font-semibold">Which role are you preparing for?</h1></div>
                  </div>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500">Choose a role to customize your interview rounds, technical questions, and coding challenges. Practice roles are examples for interview preparation, not confirmed openings.</p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100">
                    <div className="flex gap-2" aria-label="Role source">
                      <button type="button" aria-pressed={roleMode === 'practice'} onClick={() => setRoleMode('practice')} className={`rounded-t-lg border-b-2 px-3 py-2.5 text-sm font-semibold ${roleMode === 'practice' ? 'border-violet-600 text-violet-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>Practice Roles</button>
                      <button type="button" aria-pressed={roleMode === 'vacancies'} onClick={() => setRoleMode('vacancies')} className={`rounded-t-lg border-b-2 px-3 py-2.5 text-sm font-semibold ${roleMode === 'vacancies' ? 'border-violet-600 text-violet-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>Live Vacancies</button>
                    </div>
                    {roleMode === 'practice' && (
                      <label className="relative block w-full sm:w-64">
                        <span className="sr-only">Search practice roles</span>
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input value={roleSearch} onChange={event => setRoleSearch(event.target.value)} placeholder="Search roles" className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100" />
                      </label>
                    )}
                  </div>

                  {roleMode === 'vacancies' ? (
                    <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
                      <p className="text-sm font-semibold text-amber-900">Live vacancies are not configured</p>
                      <p className="mt-1 text-sm leading-6 text-amber-800">There is no verified listings source connected, so no openings are shown. Switch to Practice Roles to prepare without treating examples as current vacancies.</p>
                    </div>
                  ) : (
                    <div className="mt-5 grid gap-3 md:grid-cols-2">
                      {(practiceRolesByCompany[selectedCompany.name] ?? [])
                        .filter(role => `${role.title} ${role.summary} ${role.skills.join(' ')}`.toLowerCase().includes(roleSearch.trim().toLowerCase()))
                        .map(role => {
                          const isSelected = selectedRole?.id === role.id && selectedRole.company === role.company;
                          return (
                            <button key={role.id} type="button" aria-pressed={isSelected} onClick={() => chooseRole(role)} className={`rounded-2xl border p-5 text-left transition ${isSelected ? 'border-violet-500 bg-violet-50 ring-2 ring-violet-100' : 'border-slate-200 bg-white hover:border-violet-200 hover:bg-violet-50/30'}`}>
                              <div className="flex items-start justify-between gap-3">
                                <div><h2 className="text-sm font-semibold text-slate-900">{role.title}</h2><p className="mt-1 text-xs leading-5 text-slate-500">{role.summary}</p></div>
                                <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${isSelected ? 'border-violet-600 bg-violet-600 text-white' : 'border-slate-300 text-transparent'}`}><Check className="h-3 w-3" /></span>
                              </div>
                              <div className="mt-4 flex flex-wrap gap-1.5">{role.skills.map(skill => <span key={skill} className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600">{skill}</span>)}</div>
                              <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] font-medium text-slate-500">Practice role · not a verified opening</p>
                            </button>
                          );
                        })}
                    </div>
                  )}

                  {roleMode === 'practice' && (practiceRolesByCompany[selectedCompany.name] ?? []).filter(role => `${role.title} ${role.summary} ${role.skills.join(' ')}`.toLowerCase().includes(roleSearch.trim().toLowerCase())).length === 0 && (
                    <p className="mt-6 rounded-xl bg-slate-50 p-5 text-sm text-slate-500">No practice roles match that search.</p>
                  )}
                  {roleError && <p role="alert" className="mt-4 text-sm font-medium text-rose-600">{roleError}</p>}
                  <div className="mt-7 flex flex-col-reverse justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                    <p className="text-xs text-slate-400">{selectedRole && roleMode === 'practice' ? `Selected: ${selectedRole.title}` : 'Select a practice role to continue.'}</p>
                    <button type="button" disabled={!selectedRole || roleMode !== 'practice'} onClick={continueWithRole} className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300">Continue <ArrowRight className="h-4 w-4" /></button>
                  </div>
                </section>
              </motion.div>
            )}

            {stage === 'rounds' && selectedCompany && (
              <motion.div key="rounds" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-5xl">
                <button onClick={() => { stopAllVoice(); setRoleError(''); setStage('roles'); }} className="mb-4 flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-violet-600"><ArrowLeft className="h-4 w-4" /> Back to role selection</button>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                  <div className="flex flex-wrap items-center gap-4"><div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedCompany.logoClass} text-2xl font-bold text-white`}>{selectedCompany.short}</div><div><p className="text-xs font-semibold uppercase tracking-wider text-violet-600">Company Practice Flow</p><h1 className="mt-1 text-2xl font-semibold">{selectedCompany.name} · {selectedRole?.title}</h1><p className="mt-1 text-xs text-slate-400">Complete each role-focused round one by one</p></div></div>
                  <div className="mt-7 grid gap-3 sm:grid-cols-3"><InfoCard label="Rounds" value={`${roleRounds.length}`} /><InfoCard label="Estimated time" value={`${totalMinutes} min`} /><InfoCard label="Mode" value="AI + Camera" /></div>
                  <div className="mt-8"><h2 className="text-sm font-semibold">Interview rounds</h2><div className="relative mt-5 space-y-3">{roleRounds.map((round, i) => { const Icon = iconForRound(round.type); return <div key={`${round.title}-${i}`} className="relative flex gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-violet-200 hover:bg-violet-50/30"><div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${roundColor(round.type)}`}><Icon className="h-5 w-5" /></div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><p className="text-sm font-semibold">{i + 1}. {round.title}</p><span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">{round.duration} min</span></div><p className="mt-1 text-xs leading-5 text-slate-500">{round.description}</p></div><div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-xs font-bold text-slate-400">{i + 1}</div></div>; })}</div></div>
                  {selectedProfile && <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4"><p className="text-xs font-semibold text-blue-900">Role focus</p><p className="mt-1 text-xs leading-5 text-blue-800">{selectedProfile.questionCategories.join(' · ')}</p><p className="mt-1 text-[11px] text-blue-700">Coding language: {selectedProfile.codingLanguage}</p></div>}
                  <div className="mt-7 rounded-2xl border border-violet-100 bg-violet-50 p-5"><div className="flex gap-3"><Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" /><div><p className="text-sm font-semibold text-violet-900">Ready to begin?</p><p className="mt-1 text-xs leading-5 text-violet-700">Round 1 starts first. After you finish it, the next role-focused round will unlock automatically.</p></div></div><button onClick={startRound} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700">Start Interview <Video className="h-4 w-4" /> <ArrowRight className="h-4 w-4" /></button>{(streamError || roleError) && <p role="alert" className="mt-3 text-xs font-medium text-rose-600">{roleError || streamError}</p>}</div>
                </div>
              </motion.div>
            )}

            {stage === 'interview' && selectedCompany && currentRound && (
              <motion.div key="interview" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <div className="mb-5 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wider text-violet-600">{selectedCompany.name} · {selectedRole?.title} · Round {roundIndex + 1}/{roleRounds.length}</p><h1 className="mt-1 text-2xl font-semibold">{currentRound.title}</h1></div><div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs text-slate-500 shadow-sm ring-1 ring-slate-200"><Clock3 className="h-4 w-4" /> {currentRound.duration} min</div></div>
                <div className="mb-5 h-2 overflow-hidden rounded-full bg-slate-200"><motion.div animate={{ width: `${((roundIndex + 1) / roleRounds.length) * 100}%` }} className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-500" /></div>
                {evaluation.status !== 'checking' && evaluation.feedback && (
                  <div className={`mb-5 rounded-2xl border p-4 ${evaluation.status === 'correct' ? 'border-emerald-200 bg-emerald-50' : evaluation.status === 'wrong' ? 'border-rose-200 bg-rose-50' : 'border-amber-200 bg-amber-50'}`}>
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${evaluation.status === 'correct' ? 'bg-emerald-100 text-emerald-700' : evaluation.status === 'wrong' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                        {evaluation.status === 'correct' ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                      </div>
                      <div>
                        <p className={`text-sm font-bold ${evaluation.status === 'correct' ? 'text-emerald-800' : evaluation.status === 'wrong' ? 'text-rose-800' : 'text-amber-800'}`}>
                          {evaluation.status === 'correct' ? 'Correct' : evaluation.status === 'wrong' ? 'Wrong' : 'Not Verified'}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-600">{evaluation.feedback}</p>
                        {typeof evaluation.score === 'number' && <p className="mt-1 text-[11px] font-semibold text-slate-500">Evaluation score: {evaluation.score}/100</p>}
                      </div>
                    </div>
                  </div>
                )}
                {evaluation.status === 'checking' && isEvaluating && (
                  <div className="mb-5 flex items-center gap-2 rounded-xl border border-violet-100 bg-violet-50 px-4 py-3 text-xs font-semibold text-violet-700">
                    <Sparkles className="h-4 w-4 animate-pulse" /> AI is evaluating your answer. It will not mark an unverified answer as correct.
                  </div>
                )}
                {renderInterview()}
              </motion.div>
            )}

            {stage === 'result' && selectedCompany && (
              <motion.div key="result" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-4xl">
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12"><div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 className="h-10 w-10" /></div><p className="mt-5 text-xs font-semibold uppercase tracking-wider text-violet-600">Interview Complete</p><h1 className="mt-2 text-3xl font-semibold">{selectedCompany.name} · {selectedRole?.title} Practice Completed</h1><p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">You completed all {roleRounds.length} role-focused rounds. Use this result as practice feedback, not as an actual company hiring score.</p><div className="mx-auto mt-7 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-blue-500 text-4xl font-bold text-white shadow-lg">{Math.min(100, finalScore)}%</div><div className="mt-8 grid gap-3 sm:grid-cols-3"><Feedback label="Completed" value={`${roleRounds.length} rounds`} /><Feedback label="Coding" value={selectedProfile?.codingLanguage ?? 'Role-specific'} /><Feedback label="Next" value="Practice again" /></div><button onClick={() => { stopAllVoice(); setStage('companies'); setSelectedCompany(null); setSelectedRole(null); setRoleRounds([]); }} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">Back to Companies <ArrowRight className="h-4 w-4" /></button></div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* AI interviewer bot (pure CSS / React, no images or paid services)  */
/* ------------------------------------------------------------------ */

const BOT_CSS = `
.apbot{position:relative;flex-shrink:0}
.apbot-stage{position:absolute;left:0;top:0;width:220px;height:220px;transform-origin:top left}
.apbot-glow{position:absolute;left:-40px;top:-30px;width:300px;height:300px;border-radius:50%;
  background:radial-gradient(circle,rgba(139,108,255,.38) 0%,rgba(236,142,200,.18) 40%,rgba(255,255,255,0) 70%);
  animation:apbot-breathe 4s ease-in-out infinite}
.apbot-ring{position:absolute;left:5px;top:5px;width:210px;height:210px;border-radius:50%;border:1px dashed rgba(124,92,255,.35)}
.apbot-wave{position:absolute;left:30px;top:30px;width:160px;height:160px;border-radius:50%;border:2px solid rgba(124,92,255,.45);opacity:0}
.apbot-float{position:absolute;left:0;top:0;width:220px;height:220px;animation:apbot-float 4s ease-in-out infinite}
.apbot-antenna{position:absolute;left:109px;top:30px;width:2px;height:28px;border-radius:2px;
  background:linear-gradient(to bottom,rgba(255,255,255,.95),rgba(255,255,255,.15))}
.apbot-ball{position:absolute;left:-6px;top:-10px;width:14px;height:14px;border-radius:50%;background:#fff;
  box-shadow:0 0 14px 4px rgba(255,255,255,.9),0 0 28px 8px rgba(167,139,250,.55)}
.apbot-body{position:absolute;left:44px;top:56px;width:132px;height:126px;border-radius:38px 42px 40px 36px;
  background:linear-gradient(160deg,#7b5cff 0%,#8a78f8 36%,#ee90c4 66%,#a8cdf0 100%);
  box-shadow:0 22px 46px rgba(124,92,255,.42),inset 0 2px 8px rgba(255,255,255,.55),inset 0 -6px 14px rgba(120,90,255,.25)}
.apbot-plate{position:absolute;left:7px;top:6px;right:5px;bottom:8px;border-radius:34px 38px 36px 32px;
  background:linear-gradient(170deg,rgba(255,255,255,.28) 0%,rgba(255,255,255,0) 55%)}
.apbot-sparkle{position:absolute;left:34px;top:22px;width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.75);filter:blur(1px)}
.apbot-face{position:absolute;left:0;top:0;width:100%;height:100%}
.apbot-eye{position:absolute;top:50px;width:16px;height:16px;border-radius:50%;background:#fff;
  box-shadow:0 0 8px rgba(255,255,255,.8);transform-origin:center;animation:apbot-blink 5s ease-in-out infinite}
.apbot-eye-l{left:32px}
.apbot-eye-r{left:84px}
.apbot-mouth{position:absolute;left:55px;top:80px;width:22px;height:3px;border-radius:3px;background:#fff}

.apbot-speaking .apbot-float,.apbot-feedback .apbot-float{animation:apbot-bounce .8s ease-in-out infinite}
.apbot-speaking .apbot-glow,.apbot-feedback .apbot-glow{animation-duration:1.2s}
.apbot-speaking .apbot-mouth,.apbot-feedback .apbot-mouth{animation:apbot-talk .38s ease-in-out infinite}
.apbot-speaking .apbot-wave,.apbot-feedback .apbot-wave{animation:apbot-wave 1.8s ease-out infinite}
.apbot-speaking .apbot-wave-2,.apbot-feedback .apbot-wave-2{animation-delay:.9s}

.apbot-listening .apbot-wave{border-color:rgba(56,189,248,.55);animation:apbot-wave 2.4s ease-out infinite}
.apbot-listening .apbot-wave-2{animation-delay:1.2s}
.apbot-listening .apbot-eye{top:49px;width:19px;height:19px}
.apbot-listening .apbot-eye-l{left:30px}
.apbot-listening .apbot-eye-r{left:83px}
.apbot-listening .apbot-ball{animation:apbot-ball 1s ease-in-out infinite}
.apbot-listening .apbot-mouth{width:12px;height:12px;border-radius:50%;left:60px;top:78px;background:rgba(255,255,255,.95)}

.apbot-evaluating .apbot-face{animation:apbot-look 1.4s ease-in-out infinite}
.apbot-evaluating .apbot-ball{animation:apbot-ball .5s ease-in-out infinite}
.apbot-evaluating .apbot-mouth{width:14px}

.apbot-bar{width:3px;border-radius:2px;background:#7c5cff;animation:apbot-bar .9s ease-in-out infinite}

@keyframes apbot-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes apbot-bounce{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-4px) scale(1.02)}}
@keyframes apbot-breathe{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}
@keyframes apbot-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes apbot-talk{0%,100%{height:3px;width:22px;border-radius:3px}50%{height:15px;width:18px;border-radius:50%}}
@keyframes apbot-wave{0%{transform:scale(.9);opacity:.6}100%{transform:scale(1.35);opacity:0}}
@keyframes apbot-ball{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}
@keyframes apbot-look{0%,100%{transform:translateX(-4px)}50%{transform:translateX(4px)}}
@keyframes apbot-bar{0%,100%{height:4px}50%{height:14px}}
@media (prefers-reduced-motion: reduce){
  .apbot *{animation-duration:0s !important;animation-iteration-count:1 !important}
}
`;

function AIBot({ status, size = 240 }: { status: InterviewerStatus; size?: number }) {
  const scale = size / 220;
  const clip = size < 120;
  return (
    <div
      className={`apbot apbot-${status}`}
      style={{ width: size, height: size, overflow: clip ? 'hidden' : 'visible', borderRadius: clip ? 16 : undefined }}
      aria-label={`AI interviewer: ${statusLabel(status)}`}
      role="img"
    >
      <style>{BOT_CSS}</style>
      <div className="apbot-stage" style={{ transform: `scale(${scale})` }}>
        <div className="apbot-glow" />
        <div className="apbot-ring" />
        <div className="apbot-wave apbot-wave-1" />
        <div className="apbot-wave apbot-wave-2" />
        <div className="apbot-float">
          <div className="apbot-antenna"><span className="apbot-ball" /></div>
          <div className="apbot-body">
            <div className="apbot-plate" />
            <div className="apbot-sparkle" />
            <div className="apbot-face">
              <span className="apbot-eye apbot-eye-l" />
              <span className="apbot-eye apbot-eye-r" />
              <span className="apbot-mouth" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MicBars() {
  return (
    <span className="flex items-center gap-2">
      <Mic className="h-4 w-4 text-rose-500" />
      <span className="flex h-4 items-center gap-[3px]">
        {[0, 120, 240, 120, 0].map((d, i) => (
          <span key={i} className="apbot-bar" style={{ animationDelay: `${d}ms` }} />
        ))}
      </span>
    </span>
  );
}

function Sidebar({ active, onNavigate }: { active: string; onNavigate?: (href: string) => void }) {
  const items = [
    { label: 'Home', href: '/dashboard', icon: Home },
    { label: 'Resume Analysis', href: '/resumeanalysis', icon: FileText },
    { label: 'Mock Interview', href: '/mock-interviews', icon: MessageCircle },
    { label: 'Settings', href: '/dashboard', icon: Settings },
  ] as const;

  return <nav className="flex flex-1 flex-col space-y-1 px-4 py-5">
    <div className="mb-6 flex items-center gap-3 px-2"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 text-sm font-bold text-white shadow-md shadow-violet-200">AP</div><div><p className="text-sm font-semibold">AI Placement</p><p className="text-[10px] text-slate-400">AI Career &amp; Placement Mentor</p></div></div>
    {items.map(({ label, href, icon: Icon }) => <button type="button" key={label} onClick={() => onNavigate?.(href)} className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${active === label ? 'bg-gradient-to-r from-violet-50 to-blue-50 font-medium text-violet-700' : 'text-slate-500 hover:bg-slate-50'}`}>
      {active === label && <span className="absolute -left-4 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-violet-600" />}
      <Icon className="h-[18px] w-[18px]" />
      {label}
    </button>)}
    <div className="!mt-auto border-t border-slate-100 pt-4">
      <button type="button" onClick={() => onNavigate?.('/login')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-500 transition hover:bg-slate-50"><LogOut className="h-[18px] w-[18px]" /> Logout</button>
    </div>
  </nav>;
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl bg-white/10 p-3 backdrop-blur"><p className="text-[10px] text-violet-200">{label}</p><p className="mt-1 text-sm font-semibold text-white">{value}</p></div>;
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl bg-slate-50 p-4"><p className="text-[11px] text-slate-400">{label}</p><p className="mt-1 text-lg font-semibold">{value}</p></div>;
}

function Feedback({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl bg-slate-50 p-4"><p className="text-[11px] text-slate-400">{label}</p><p className="mt-1 text-sm font-semibold">{value}</p></div>;
}

function ProgressCard({ title, current, total }: { title: string; current: number; total: number }) {
  const pct = Math.round((current / total) * 100);
  return <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-semibold">{title}</p><span className="text-xs text-slate-400">{current}/{total}</span></div><div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-violet-600 transition-all" style={{ width: `${pct}%` }} /></div><div className="mt-5 space-y-2">{Array.from({ length: total }).map((_, i) => <div key={i} className="flex items-center gap-3 text-xs"><span className={`h-6 w-6 rounded-full ${i < current ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-400'} flex items-center justify-center`}>{i < current ? <Check className="h-3.5 w-3.5" /> : i + 1}</span><span className={i === current - 1 ? 'font-semibold text-slate-800' : 'text-slate-400'}>Question {i + 1}</span></div>)}</div></aside>;
}

function InterviewerPanel({
  company, videoRef, cameraOn, micOn, onMic, onCamera
}: {
  company: string;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  cameraOn: boolean;
  micOn: boolean;
  onMic: () => void;
  onCamera: () => void;
}) {
  return <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
    <div className="relative min-h-[310px] bg-gradient-to-br from-[#17112F] via-[#30205F] to-[#183A72] p-6">
      <div className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold text-white">AI INTERVIEWER</div>
      <div className="flex h-[260px] items-center justify-center">
        <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
          <div className="absolute h-28 w-28 animate-pulse rounded-full bg-violet-400/20 blur-2xl" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-blue-400 shadow-xl"><Sparkles className="h-10 w-10 text-white" /></div>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/20 p-3 text-xs text-violet-100">AI interviewer will ask technical/behavioral questions and speak them through your browser voice.</div>
    </div>
    <div className="relative h-52 bg-slate-950">
      <video ref={videoRef} autoPlay muted playsInline className="h-full w-full object-cover" />
      {!cameraOn && <div className="absolute inset-0 flex flex-col items-center justify-center text-white"><VideoOff className="h-8 w-8 text-slate-500" /><p className="mt-2 text-xs text-slate-400">Camera preview is off</p></div>}
      <div className="absolute bottom-3 left-3 flex items-center gap-2"><span className="rounded-lg bg-black/50 px-2 py-1 text-[10px] font-semibold text-white">YOU · {company}</span></div>
      <div className="absolute bottom-3 right-3 flex gap-2"><button onClick={onMic} className={`flex h-9 w-9 items-center justify-center rounded-lg ${micOn ? 'bg-white text-slate-700' : 'bg-rose-500 text-white'}`}>{micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}</button><button onClick={onCamera} className={`flex h-9 w-9 items-center justify-center rounded-lg ${cameraOn ? 'bg-white text-slate-700' : 'bg-rose-500 text-white'}`}>{cameraOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}</button></div>
    </div>
  </section>;
}
