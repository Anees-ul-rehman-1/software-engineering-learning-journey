import { supabase } from "./supabase.js";

export async function getTasks() {
    const { data, error } = await supabase
        .from("tasks")
        .select("id, title, description, category, status, created_at")
        .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
}

export async function addTask({ title, description, category }) {
    const payLoad = {
        title: title.trim(),
        category: category
    };

    const cleanDescription = description?.trim();
    if (cleanDescription) payLoad.description = cleanDescription;

    const { data, error } = await supabase
        .from("tasks")
        .insert(payLoad)
        .select("id, title, description, category, status, created_at")
        .single();

    if (error) throw error;
    return data;
}

export async function toggleTask(id, nextStatus) {
    const { data, error } = await supabase
        .from("tasks")
        .update({ status: nextStatus }).eq("id", id)
        .select("id, title, description, category, status, created_at")
        .single();

    if (error) throw error;
    return data;
}

export async function deleteTask(id) {
    const { error } = await supabase
        .from("tasks")
        .delete()
        .eq("id", id);

    if (error) throw error;
}

export async function editTask({ id, title, description, category }) {
    const payLoad = {
        title: title.trim(),
        category: category
    };

    if (description !== undefined)
        payLoad.description = description.trim() || "Description not added";

    const { data, error } = await supabase
        .from("tasks")
        .update(payLoad)
        .eq("id", id)
        .select("id, title, description, category, status, created_at")
        .single();

    if (error) throw error;
    return data;
}