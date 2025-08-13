import React, { memo } from 'react';

const BulkActions = ({ activeCount, completeAll, clearCompleted }) => {
  return (
    <div className="bulk-actions">
      <span>{activeCount} {activeCount === 1 ? 'item' : 'items'} left</span>
      <div>
        <button onClick={completeAll}>Complete All</button>
        <button onClick={clearCompleted}>Clear Completed</button>
      </div>
    </div>
  );
};

export default memo(BulkActions);
