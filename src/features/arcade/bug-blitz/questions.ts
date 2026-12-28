/**
 * Bug Blitz question bank.
 *
 * Every snippet contains exactly one real, commonly-encountered bug. Questions
 * are grouped by difficulty (1 = fundamentals, 2 = intermediate, 3 = advanced)
 * and the game draws harder tiers as the player's correct-answer count grows.
 */

export type Difficulty = 1 | 2 | 3;

export type Language = "JavaScript" | "TypeScript" | "React" | "Python" | "SQL";

export interface BugQuestion {
  id: string;
  difficulty: Difficulty;
  language: Language;
  /** Short context shown above the snippet. */
  prompt: string;
  code: string;
  /** Exactly four answer choices. */
  choices: readonly [string, string, string, string];
  /** Index (0–3) of the correct choice. */
  answer: 0 | 1 | 2 | 3;
  /** One or two sentences explaining the bug and the fix. */
  explanation: string;
}

export const questions: readonly BugQuestion[] = [
  /* ---------------------------------------------------------------- Tier 1 */
  {
    id: "assign-vs-compare",
    difficulty: 1,
    language: "JavaScript",
    prompt: "Every user is treated as an admin. Why?",
    code: `function canDelete(user) {
  if (user.role = "admin") {
    return true;
  }
  return false;
}`,
    choices: [
      "`return false` is unreachable",
      "`=` assigns instead of comparing",
      "Strings can't be compared in `if`",
      "`user.role` must be destructured first",
    ],
    answer: 1,
    explanation:
      "`user.role = \"admin\"` assigns the string (truthy), so the branch always runs. Use `===` to compare.",
  },
  {
    id: "off-by-one",
    difficulty: 1,
    language: "JavaScript",
    prompt: "The last logged value is `NaN`. What's wrong?",
    code: `const prices = [10, 20, 30];

for (let i = 0; i <= prices.length; i++) {
  console.log(prices[i] * 2);
}`,
    choices: [
      "`let` should be `var`",
      "Arrays start at index 1",
      "The loop uses `<=`, reading past the end",
      "`console.log` can't print numbers",
    ],
    answer: 2,
    explanation:
      "With `<=` the loop reads `prices[3]`, which is `undefined`; `undefined * 2` is `NaN`. Use `i < prices.length`.",
  },
  {
    id: "mutable-default",
    difficulty: 1,
    language: "Python",
    prompt: "Separate calls keep sharing the same cart. Why?",
    code: `def add_item(item, cart=[]):
    cart.append(item)
    return cart

add_item("apple")   # ['apple']
add_item("banana")  # ['apple', 'banana'] ?!`,
    choices: [
      "The default list is created once and shared between calls",
      "`append` returns `None`",
      "Strings can't be appended to lists",
      "`cart` must be declared `global`",
    ],
    answer: 0,
    explanation:
      "Default arguments are evaluated once at definition time. Use `cart=None` and create a new list inside the function.",
  },
  {
    id: "default-sort",
    difficulty: 1,
    language: "JavaScript",
    prompt: "Scores come back as `[1, 10, 9]`. What's the bug?",
    code: `const scores = [10, 9, 1];
const ranked = scores.sort();

console.log(ranked);`,
    choices: [
      "`sort` only works on strings",
      "`sort` returns a new array",
      "Numbers must be wrapped in `Number()`",
      "Default `sort` compares values as strings",
    ],
    answer: 3,
    explanation:
      "Without a comparator, `sort` converts items to strings and sorts lexicographically. Use `scores.sort((a, b) => a - b)`.",
  },
  {
    id: "typeof-null",
    difficulty: 1,
    language: "JavaScript",
    prompt: "This crashes with `Cannot read properties of null`. Why?",
    code: `function getId(value) {
  if (typeof value === "object") {
    return value.id;
  }
  return null;
}

getId(null);`,
    choices: [
      "`typeof` returns `\"undefined\"` for objects",
      "`typeof null` is also `\"object\"`",
      "Functions can't return `null`",
      "`value.id` needs optional chaining on the return",
    ],
    answer: 1,
    explanation:
      "`typeof null === \"object\"` is a long-standing JavaScript quirk. Check `value !== null` (or use `value?.id`).",
  },
  {
    id: "python-is-string",
    difficulty: 1,
    language: "Python",
    prompt: "This check is unreliable in production. Why?",
    code: `status = get_status_from_api()

if status is "active":
    grant_access()`,
    choices: [
      "`get_status_from_api` must be awaited",
      "Strings need `.lower()` first",
      "`is` checks identity, not equality",
      "`if` requires parentheses",
    ],
    answer: 2,
    explanation:
      "`is` compares object identity; two equal strings aren't guaranteed to be the same object. Use `==` for value comparison.",
  },
  {
    id: "date-month",
    difficulty: 1,
    language: "JavaScript",
    prompt: "Meant to be 1 December 2026. What date is it?",
    code: `const launch = new Date(2026, 12, 1);

console.log(launch.toDateString());`,
    choices: [
      "1 January 2027 — months are zero-indexed",
      "Invalid Date — 12 is out of range",
      "1 December 2026 as intended",
      "12 January 2026 — day and month are swapped",
    ],
    answer: 0,
    explanation:
      "`Date` months run 0–11, so 12 overflows into January of the next year. December is month `11`.",
  },

  /* ---------------------------------------------------------------- Tier 2 */
  {
    id: "missing-await-fetch",
    difficulty: 2,
    language: "JavaScript",
    prompt: "This throws `res.json is not a function`. Why?",
    code: `async function loadUser(id) {
  const res = fetch(\`/api/users/\${id}\`);
  const user = await res.json();
  return user;
}`,
    choices: [
      "Template literals can't be used in URLs",
      "`async` functions can't return objects",
      "`res.json()` should not be awaited",
      "`fetch` isn't awaited, so `res` is a Promise",
    ],
    answer: 3,
    explanation:
      "Without `await`, `res` is a pending Promise, which has no `.json()` method. Write `const res = await fetch(...)`.",
  },
  {
    id: "effect-missing-dep",
    difficulty: 2,
    language: "React",
    prompt: "Navigating to another profile still shows the first user. Why?",
    code: `function Profile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser(userId).then(setUser);
  }, []);

  return <Card user={user} />;
}`,
    choices: [
      "`useState(null)` should be `useState({})`",
      "The effect's dependency array is missing `userId`",
      "`setUser` must be wrapped in `useCallback`",
      "Effects can't call async functions",
    ],
    answer: 1,
    explanation:
      "An empty dependency array runs the effect only once. Add `userId` so the data refetches when the prop changes.",
  },
  {
    id: "stale-state-updates",
    difficulty: 2,
    language: "React",
    prompt: "Clicking “+3” only adds 1. Why?",
    code: `const [count, setCount] = useState(0);

function addThree() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}`,
    choices: [
      "Each call reads the same stale `count` value",
      "`setCount` can only be called once per render",
      "`useState` must be initialised with `1`",
      "The handler needs `event.preventDefault()`",
    ],
    answer: 0,
    explanation:
      "All three updates use the `count` captured in this render. Use the functional form: `setCount(c => c + 1)`.",
  },
  {
    id: "var-closure",
    difficulty: 2,
    language: "JavaScript",
    prompt: "This prints `3 3 3` instead of `0 1 2`. Why?",
    code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
    choices: [
      "`setTimeout` with `0` runs synchronously",
      "Arrow functions can't capture variables",
      "`var` is function-scoped, so all callbacks share one `i`",
      "The loop condition should be `i <= 3`",
    ],
    answer: 2,
    explanation:
      "`var` creates a single binding; by the time callbacks run, `i` is 3. `let` creates a new binding per iteration.",
  },
  {
    id: "index-as-key",
    difficulty: 2,
    language: "React",
    prompt: "Deleting a row leaves the wrong input text behind. Why?",
    code: `{todos.map((todo, index) => (
  <TodoRow
    key={index}
    todo={todo}
    onDelete={() => remove(todo.id)}
  />
))}`,
    choices: [
      "`map` must return a fragment",
      "`onDelete` should be defined outside the loop",
      "`todo` must be spread as props",
      "Using the index as `key` breaks identity when items are removed",
    ],
    answer: 3,
    explanation:
      "When an item is removed, indexes shift and React reuses the wrong component state. Use a stable key like `todo.id`.",
  },
  {
    id: "fastapi-404",
    difficulty: 2,
    language: "Python",
    prompt: "Unknown IDs return `200 null` instead of an error. Why?",
    code: `@app.get("/users/{user_id}")
def get_user(user_id: int):
    user = db.get(User, user_id)
    return user`,
    choices: [
      "Path parameters can't be typed as `int`",
      "A missing user isn't handled — it should raise `HTTPException(404)`",
      "The route must be declared `async`",
      "`db.get` needs `await`",
    ],
    answer: 1,
    explanation:
      "When `db.get` returns `None`, FastAPI serialises it as `null` with 200. Check for `None` and raise `HTTPException(status_code=404)`.",
  },
  {
    id: "sql-injection",
    difficulty: 2,
    language: "Python",
    prompt: "What's the critical issue in this login query?",
    code: `def find_user(email):
    query = "SELECT * FROM users WHERE email = '" + email + "'"
    return db.execute(query).fetchone()`,
    choices: [
      "User input is concatenated into SQL — injection risk",
      "`SELECT *` is invalid syntax",
      "`fetchone` should be `fetchall`",
      "Emails must be lower-cased first",
    ],
    answer: 0,
    explanation:
      "An email like `' OR '1'='1` rewrites the query. Use parameterised queries, e.g. `db.execute(\"... WHERE email = :email\", {\"email\": email})`.",
  },
  {
    id: "reduce-empty",
    difficulty: 2,
    language: "JavaScript",
    prompt: "An empty cart crashes the checkout page. Why?",
    code: `function cartTotal(prices) {
  return prices.reduce((sum, price) => sum + price);
}

cartTotal([]);`,
    choices: [
      "`reduce` can't add numbers",
      "Arrow functions need explicit `return`",
      "`reduce` on an empty array with no initial value throws",
      "`prices` must be converted with `Array.from`",
    ],
    answer: 2,
    explanation:
      "`[].reduce(fn)` throws `TypeError: Reduce of empty array with no initial value`. Pass `0` as the initial value.",
  },
  {
    id: "fetch-not-ok",
    difficulty: 2,
    language: "TypeScript",
    prompt: "A 500 error is silently treated as success. Why?",
    code: `async function getOrders(): Promise<Order[]> {
  try {
    const res = await fetch("/api/orders");
    return await res.json();
  } catch {
    throw new Error("Failed to load orders");
  }
}`,
    choices: [
      "`try/catch` doesn't work with `await`",
      "The return type should be `Promise<any>`",
      "`res.json()` must not be awaited inside `try`",
      "`fetch` only rejects on network failure; `res.ok` is never checked",
    ],
    answer: 3,
    explanation:
      "HTTP 4xx/5xx responses still resolve. Check `if (!res.ok) throw ...` before parsing the body.",
  },
  {
    id: "interval-cleanup",
    difficulty: 2,
    language: "React",
    prompt: "The clock speeds up every time the component remounts. Why?",
    code: `function Clock() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    setInterval(() => setNow(Date.now()), 1000);
  }, []);

  return <time>{new Date(now).toLocaleTimeString()}</time>;
}`,
    choices: [
      "`Date.now()` can't be stored in state",
      "The interval is never cleared in a cleanup function",
      "`setInterval` must use 60 instead of 1000",
      "`useEffect` should be `useLayoutEffect`",
    ],
    answer: 1,
    explanation:
      "Each mount starts a new interval that is never stopped. Return `() => clearInterval(id)` from the effect.",
  },

  /* ---------------------------------------------------------------- Tier 3 */
  {
    id: "foreach-async",
    difficulty: 3,
    language: "JavaScript",
    prompt: "“Done” logs before any record is saved. Why?",
    code: `async function saveAll(records) {
  records.forEach(async (record) => {
    await db.save(record);
  });
  console.log("Done");
}`,
    choices: [
      "`forEach` doesn't wait for async callbacks",
      "`db.save` must be called without `await`",
      "`console.log` runs on a separate thread",
      "Async arrow functions are not allowed",
    ],
    answer: 0,
    explanation:
      "`forEach` ignores returned Promises. Use `for...of` with `await`, or `await Promise.all(records.map(db.save))`.",
  },
  {
    id: "fetch-race",
    difficulty: 3,
    language: "React",
    prompt: "Typing fast sometimes shows results for an older query. Why?",
    code: `useEffect(() => {
  fetch(\`/api/search?q=\${query}\`)
    .then((res) => res.json())
    .then(setResults);
}, [query]);`,
    choices: [
      "`query` must be URL-encoded with `escape`",
      "The dependency array should be empty",
      "Out-of-order responses overwrite newer results — no abort/ignore",
      "`setResults` can't be passed directly to `then`",
    ],
    answer: 2,
    explanation:
      "Slow earlier requests can resolve last. Use an `AbortController` or an `ignore` flag in the effect cleanup.",
  },
  {
    id: "blocking-async",
    difficulty: 3,
    language: "Python",
    prompt: "One slow request freezes every other request. Why?",
    code: `import time

@app.get("/report")
async def build_report():
    time.sleep(5)  # simulate slow work
    return {"status": "ready"}`,
    choices: [
      "Dictionaries can't be returned from routes",
      "`time.sleep` blocks the event loop inside an `async` route",
      "The route path must end with `/`",
      "FastAPI routes can't sleep",
    ],
    answer: 1,
    explanation:
      "Blocking calls inside `async def` stall the whole event loop. Use `await asyncio.sleep(...)`, async libraries, or a plain `def` route.",
  },
  {
    id: "n-plus-one",
    difficulty: 3,
    language: "Python",
    prompt: "This endpoint fires 101 SQL queries for 100 users. Why?",
    code: `users = session.scalars(select(User)).all()

return [
    {"name": u.name, "posts": len(u.posts)}
    for u in users
]`,
    choices: [
      "`scalars` returns tuples instead of objects",
      "List comprehensions run queries in parallel",
      "`len` triggers a full table scan",
      "Lazy-loading `u.posts` runs one query per user (N+1)",
    ],
    answer: 3,
    explanation:
      "Each access to the lazy relationship issues a new query. Eager-load with `select(User).options(selectinload(User.posts))`.",
  },
  {
    id: "jwt-no-verify",
    difficulty: 3,
    language: "Python",
    prompt: "Attackers can impersonate any user. Why?",
    code: `def current_user(token: str):
    payload = jwt.decode(
        token,
        options={"verify_signature": False},
    )
    return get_user(payload["sub"])`,
    choices: [
      "The signature isn't verified, so forged tokens are accepted",
      "`sub` should be `user_id`",
      "Tokens must be base64-decoded first",
      "`jwt.decode` is async",
    ],
    answer: 0,
    explanation:
      "Disabling signature verification trusts any payload. Decode with the secret/public key and an explicit `algorithms=[...]` list.",
  },
  {
    id: "setstate-in-render",
    difficulty: 3,
    language: "React",
    prompt: "This component crashes with “Too many re-renders”. Why?",
    code: `function Banner({ data }) {
  const [ready, setReady] = useState(false);

  if (data) {
    setReady(true);
  }

  return ready ? <Hero data={data} /> : <Spinner />;
}`,
    choices: [
      "Ternaries can't return components",
      "`useState(false)` must be `useState(null)`",
      "State is set unconditionally during render, causing a loop",
      "`data` must be destructured with a default",
    ],
    answer: 2,
    explanation:
      "Calling `setReady` during render triggers another render forever. Derive it instead: `const ready = Boolean(data)`.",
  },
  {
    id: "shallow-copy-state",
    difficulty: 3,
    language: "React",
    prompt: "The UI doesn't update after renaming the user. Why?",
    code: `function rename(name) {
  setState((prev) => {
    const next = { ...prev };
    next.user.name = name;
    return next;
  });
}`,
    choices: [
      "`setState` can't take a function",
      "Spread syntax deep-clones nested objects",
      "`name` must be trimmed",
      "The nested `user` object is mutated — the spread is only shallow",
    ],
    answer: 3,
    explanation:
      "`{ ...prev }` copies one level; `next.user` is still the old object. Copy nested levels: `{ ...prev, user: { ...prev.user, name } }`.",
  },
  {
    id: "promise-all-fail-fast",
    difficulty: 3,
    language: "TypeScript",
    prompt: "One failed thumbnail hides every successful upload. Why?",
    code: `const results = await Promise.all(
  files.map((file) => uploadThumbnail(file)),
);

showUploaded(results);`,
    choices: [
      "`map` can't return Promises",
      "`Promise.all` rejects as soon as any upload fails",
      "Uploads run one after another",
      "`await` can't be used with arrays",
    ],
    answer: 1,
    explanation:
      "`Promise.all` is fail-fast. Use `Promise.allSettled` to keep successful results and handle failures individually.",
  },
];
