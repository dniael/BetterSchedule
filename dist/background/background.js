const h="https://www.ratemyprofessors.com",i="https://www.ratemyprofessors.com/graphql",l="dGVzdDp0ZXN0";async function u(e){const n=e.split(" ");if(n.length<2)throw"Name does not include both first and last!";const t=n.shift(),r=n.pop(),a=new Headers({Authorization:`Basic ${l}`,"Content-Type":"application/json"}),c=new Request(i,{method:"POST",headers:a,body:JSON.stringify(d(e))}),s=(await(await fetch(c)).json()).data.search.teachers.edges;if(s.length===0)return null;for(const o of s)if(o.node.firstName.startsWith(t)&&o.node.lastName.endsWith(r)&&o.node.avgRating!==0)return{rating:o.node.avgRating,link:`${h}/professor/${o.node.legacyId}`};return null}function d(e){const n="U2Nob29sLTE0ODI=";return{query:`query TeacherSearchResultsPageQuery(
  $query: TeacherSearchQuery!
  $schoolID: ID
  $includeSchoolFilter: Boolean!
) {
  search: newSearch {
    ...TeacherSearchPagination_search_1ZLmLD
  }
  school: node(id: $schoolID) @include(if: $includeSchoolFilter) {
    __typename
    ... on School {
      name
    }
    id
  }
}

fragment TeacherSearchPagination_search_1ZLmLD on newSearch {
  teachers(query: $query, first: 8, after: "") {
    didFallback
    edges {
      cursor
      node {
        ...TeacherCard_teacher
        id
        __typename
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
    resultCount
    filters {
      field
      options {
        value
        id
      }
    }
  }
}

fragment TeacherCard_teacher on Teacher {
  id
  legacyId
  avgRating
  numRatings
  ...CardFeedback_teacher
  ...CardSchool_teacher
  ...CardName_teacher
  ...TeacherBookmark_teacher
}

fragment CardFeedback_teacher on Teacher {
  wouldTakeAgainPercent
  avgDifficulty
}

fragment CardSchool_teacher on Teacher {
  department
  school {
    name
    id
  }
}

fragment CardName_teacher on Teacher {
  firstName
  lastName
}

fragment TeacherBookmark_teacher on Teacher {
  id
  isSaved
}
`,variables:{query:{text:e,schoolID:n,fallback:!1,departmentID:null},schoolID:n,includeSchoolFilter:!0}}}const f="https://www.sfu.ca/bin/wcm/course-outlines";async function g({courseTitle:e,courseSession:n,number:t}){const r=`${f}?${n}/${e}/${t}`;try{const a=await fetch(r);if(!a.ok)throw new Error(`HTTP error! status: ${a.status}`);return(await a.json()).courseSchedule||[]}catch(a){return console.error("Error fetching course schedule:",a),[]}}chrome.runtime.onMessage.addListener((e,n,t)=>{if(e.type==="fetchProfRating"){console.log("Background received fetchProfRating for",e.profName);try{u(e.profName).then(t)}catch(r){console.log("Error in fetchProfRating:",r),t({success:!1,error:r.message})}return!0}else if(e.type==="fetchCourseSchedule"){console.log("Background received fetchCourseSchedule for",e.courseInfo);try{g(e.courseInfo).then(t)}catch(r){console.log("Error in fetchCourseSchedule:",r),t({success:!1,error:r.message})}return!0}});
