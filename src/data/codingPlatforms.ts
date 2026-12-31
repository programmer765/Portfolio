import { IconType } from 'react-icons';
import
{
  SiLeetcode as Leetcode,
  SiCodeforces as Codeforces,
  SiCodechef as Codechef,
  SiGeeksforgeeks as Geeksforgeeks
} from "react-icons/si";

interface CodingPlatform {
  name: string;
  icon: IconType;
  rank: string;
  streak: number;
  problemsSolved: number;
  maxRating: number;
  color: string;
  showMetrics: ('streak' | 'problems' | 'rating')[];
  profileUrl: string;
}

export const codingPlatforms : CodingPlatform[] = [
  {
    name: "LeetCode",
    icon: Leetcode,
    rank: "Knight",
    streak: 1381,
    problemsSolved: 1628,
    maxRating: 2019,
    color: "#FFA116",
    showMetrics: ['streak', 'problems', 'rating'],
    profileUrl: "https://leetcode.com/u/Aviprit/"
  },
  {
    name: "GeeksForGeeks",
    icon: Geeksforgeeks,
    rank: "Pupil",
    streak: 1200,
    problemsSolved: 800,
    maxRating: 1500,
    color: "#32CD32",
    showMetrics: ['streak', 'problems', 'rating'],
    profileUrl: "https://www.geeksforgeeks.org/user/avipritshah/"
  },
  {
    name: "Codeforces",
    icon: Codeforces,
    rank: "Expert",
    streak: 0,
    problemsSolved: 1004,
    maxRating: 1621,
    color: "#00A1E4",
    showMetrics: ['problems', 'rating'],
    profileUrl: "https://codeforces.com/profile/programmer765"
  },
  {
    name: "Codechef",
    icon: Codechef,
    rank: "3 star",
    streak: 0,
    problemsSolved: 600,
    maxRating: 1967,
    color: "#000000",
    showMetrics: ['problems', 'rating'],
    profileUrl: "https://www.codechef.com/users/programmer275"
  },
]
