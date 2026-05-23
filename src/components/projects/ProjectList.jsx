import React from 'react'
import ProjectCard from './ProjectCard'

const ProjectList = ({ projects, onDelete, loading }) => {
  if (loading) {
    return <div className="text-center py-8">Загрузка проектов...</div>
  }

  if (projects.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-500">Нет проектов</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map(project => (
        <ProjectCard
          key={project.id}
          project={project}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default ProjectList