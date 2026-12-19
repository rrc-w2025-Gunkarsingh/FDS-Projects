import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import type { Goal } from "../types/goal";
import { goalService } from "../services/goalService";

export function useGoals() {
  const { getToken, isLoaded, isSignedIn, sessionId } = useAuth();

  const [snapshot, setSnapshot] = useState<{
    sessionId: string;
    goals: Goal[];
  } | null>(null);

  const [loadError, setLoadError] = useState("");

  const goals =
    isSignedIn && snapshot?.sessionId === sessionId
      ? snapshot?.goals ?? []
      : [];

  const requireToken = useCallback(async () => {
    if (!isSignedIn) {
      throw new Error("Please sign in first");
    }

    const token = await getToken();

    if (!token) {
      throw new Error("Please sign in first");
    }

    return token;
  }, [getToken, isSignedIn]);

  const loadGoals = useCallback(async () => {
    if (!isLoaded || !isSignedIn || !sessionId) return;

    const token = await requireToken();
    const data = await goalService.getGoals(token);

    setSnapshot({ sessionId, goals: data });
    setLoadError("");
  }, [isLoaded, isSignedIn, sessionId, requireToken]);

  useEffect(() => {
    let cancelled = false;

    setSnapshot(null);
    setLoadError("");

    if (!isLoaded || !isSignedIn || !sessionId) return;

    async function load() {
      try {
        const token = await requireToken();
        const data = await goalService.getGoals(token);

        if (!cancelled && sessionId) {
          setSnapshot({ sessionId, goals: data });
        }
      } catch (error) {
        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Unable to load goals"
          );
        }
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, sessionId, requireToken]);

  async function addGoal(category: string, title: string) {
    const token = await requireToken();
    await goalService.addGoal(category, title, token);
    await loadGoals();
  }

  async function updateGoal(
    id: number,
    category: string,
    title: string
  ) {
    const token = await requireToken();
    await goalService.updateGoal(id, category, title, token);
    await loadGoals();
  }

  async function removeGoal(id: number) {
    const token = await requireToken();
    await goalService.removeGoal(id, token);
    await loadGoals();
  }

  async function toggleComplete(id: number) {
    const goal = goals.find((item) => item.id === id);

    if (!goal) {
      throw new Error("Goal not found");
    }

    const token = await requireToken();

    await goalService.toggleComplete(
      id,
      !goal.completed,
      token
    );

    await loadGoals();
  }

  return {
    goals,
    loadError,
    isLoaded,
    isSignedIn,
    addGoal,
    updateGoal,
    removeGoal,
    toggleComplete,
  };
}