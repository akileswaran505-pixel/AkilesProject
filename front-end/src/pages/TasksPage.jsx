import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';

const TasksPage = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // New Task Form State
    const [newTask, setNewTask] = useState({ title: '', dueDate: '', leadId: '' });

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const response = await api.get('/tasks');
            setTasks(response.data || []);
        } catch (err) {
            console.error('Error fetching tasks:', err);
            // Mock data
            setTasks([
                { id: 1, title: 'Follow up call', leadName: 'John Doe', dueDate: '2023-10-25', status: 'Pending' },
                { id: 2, title: 'Send proposal', leadName: 'Jane Smith', dueDate: '2023-10-26', status: 'Completed' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            await api.post('/tasks', newTask);
            setIsModalOpen(false);
            setNewTask({ title: '', dueDate: '', leadId: '' });
            fetchTasks();
        } catch (err) {
            console.error('Error creating task:', err);
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await api.put(`/tasks/${id}`, { status: newStatus });
            fetchTasks();
        } catch (err) {
            console.error('Error updating task:', err);
        }
    };

    const columns = [
        { label: 'Title', key: 'title' },
        { label: 'Lead', key: 'leadName' }, // Assuming API returns lead name populated
        { label: 'Due Date', key: 'dueDate' },
        {
            label: 'Status',
            key: 'status',
            render: (row) => (
                <span style={{
                    color: row.status === 'Completed' ? 'var(--success-color)' : 'var(--warning-color)',
                    fontWeight: 'bold'
                }}>
                    {row.status}
                </span>
            )
        },
    ];

    const actions = (row) => (
        row.status !== 'Completed' ? (
            <Button
                variant="secondary"
                onClick={(e) => { e.stopPropagation(); handleStatusChange(row.id, 'Completed'); }}
            >
                Mark Complete
            </Button>
        ) : null
    );

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2>Tasks</h2>
                <Button onClick={() => setIsModalOpen(true)}>+ Create Task</Button>
            </div>

            <Card>
                {loading ? <div>Loading...</div> : (
                    <Table columns={columns} data={tasks} actions={actions} />
                )}
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Create New Task"
            >
                <form onSubmit={handleCreateTask}>
                    <Input
                        label="Task Title"
                        value={newTask.title}
                        onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                        required
                    />
                    <Input
                        label="Due Date"
                        type="date"
                        value={newTask.dueDate}
                        onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                        required
                    />
                    {/* Note: In a real app, this should be a dropdown of leads */}
                    <Input
                        label="Lead ID"
                        placeholder="Enter Lead ID"
                        value={newTask.leadId}
                        onChange={(e) => setNewTask({ ...newTask, leadId: e.target.value })}
                    />

                    <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit">Create Task</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default TasksPage;
