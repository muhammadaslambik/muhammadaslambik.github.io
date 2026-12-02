document.addEventListener('DOMContentLoaded', function () {
  const workflowButton = document.getElementById('cv-example-workflow');
  const workflow = document.querySelector('.cv-case-flow');

  if (workflowButton && workflow) {
    workflowButton.addEventListener('click', function () {
      workflow.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
});