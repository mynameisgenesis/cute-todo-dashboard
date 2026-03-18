import { gql } from "@apollo/client";

export const GET_TASKS = gql`
  query GetTasks {
    tasks {
      id
      title
      status
      priority
      createdAt
    }
  }
`;

export const UPDATE_STATUS = gql`
  mutation UpdateStatus($id: ID!, $status: String!) {
    updateStatus(id: $id, status: $status) {
      id
      status
    }
  }
`;

export const CREATE_TASK = gql`
  mutation CreateTask($title: String!, $priority: String!) {
    createTask(title: $title, priority: $priority) {
      id
      title
      status
      priority
    }
  }
`;
