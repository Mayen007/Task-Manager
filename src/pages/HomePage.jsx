import React from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import ApiData from "@/components/ApiData";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-4 px-2 sm:px-4">
      <Card className="max-w-xl w-full text-center p-4 sm:p-6">
        <h1 className="text-3xl font-bold mb-4 text-blue-700 dark:text-blue-300">
          Welcome to Task Manager
        </h1>
        <p className="mb-6 text-gray-700 dark:text-gray-200">
          Organize your tasks, stay productive, and explore public APIs. <br />
          This app demonstrates React component architecture, state management,
          hooks, and API integration with Tailwind CSS.
        </p>
        <Button variant="primary" className="mr-2" as="a" href="/tasks">
          Go to Tasks
        </Button>
        <Button
          variant="secondary"
          as="a"
          href="https://github.com/Mayen007"
          target="_blank"
          rel="noopener noreferrer"
          link={true}
        >
          GitHub
        </Button>
      </Card>
      {/* Render API Data below the Card */}
      <div className="w-full max-w-4xl mt-6 sm:mt-8 px-0 sm:px-2">
        <ApiData />
      </div>
    </div>
  );
}
